#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const os = require("os");
const readline = require("readline");

const VERSION = fs
  .readFileSync(path.join(__dirname, "..", "VERSION"), "utf8")
  .trim();
const PKG_ROOT = path.join(__dirname, "..");
const HOME = os.homedir();

const TARGETS = {
  global: path.join(HOME, ".claude"),
  local: path.join(process.cwd(), ".claude"),
};

const DIRS_TO_COPY = ["skills/deep-research"];

// -- Helpers ----------------------------------------------------------------

function copyDirSync(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirSync(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function backupIfExists(target) {
  if (fs.existsSync(target)) {
    const timestamp = new Date()
      .toISOString()
      .replace(/[-:T]/g, "")
      .slice(0, 14);
    const backup = `${target}.backup.${timestamp}`;
    console.log(`  Backing up existing -> ${path.basename(backup)}`);
    fs.renameSync(target, backup);
  }
}

function install(claudeDir) {
  console.log(`\nInstalling to ${claudeDir}/\n`);

  for (const rel of DIRS_TO_COPY) {
    const src = path.join(PKG_ROOT, rel);
    const dest = path.join(claudeDir, rel);

    // Ensure parent dir exists
    fs.mkdirSync(path.dirname(dest), { recursive: true });

    backupIfExists(dest);
    copyDirSync(src, dest);
    console.log(`  Copied: ${rel}`);
  }

  console.log(`
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Install complete.

Skill installed:
  /deep-research [topic]    Run 3-stage academic research pipeline

Firecrawl MCP Setup (required):
  Deep Research uses Firecrawl for web search and scraping.
  You need a Firecrawl API key from https://firecrawl.dev

  Add Firecrawl MCP to your project:
    claude mcp add firecrawl-mcp -e FIRECRAWL_API_KEY=your-key -- npx -y firecrawl-mcp

  Then restart Claude Code to load the new skill and MCP server.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
}

// -- Main -------------------------------------------------------------------

console.log(`
Deep Research Installer v${VERSION}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);

const args = process.argv.slice(2);

if (args.includes("--global") || args.includes("-g")) {
  install(TARGETS.global);
} else if (args.includes("--local") || args.includes("-l")) {
  install(TARGETS.local);
} else {
  // Interactive prompt
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  console.log(`
Where would you like to install?

  1) Global  (~/.claude/)      Available in all projects
  2) Local   (./.claude/)      This project only
`);

  rl.question("Choose [1/2]: ", (answer) => {
    rl.close();
    const choice = answer.trim();
    if (choice === "1" || choice.toLowerCase() === "global") {
      install(TARGETS.global);
    } else if (choice === "2" || choice.toLowerCase() === "local") {
      install(TARGETS.local);
    } else {
      console.log("Invalid choice. Use --global or --local flag, or enter 1 or 2.");
      process.exit(1);
    }
  });
}
