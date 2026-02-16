#!/usr/bin/env bash
set -euo pipefail

# Deep Research Installer
# Creates directory-level symlinks from this repo into ~/.claude/

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CLAUDE_DIR="${HOME}/.claude"
SKILLS_TARGET="${CLAUDE_DIR}/skills/deep-research"

echo "Deep Research Installer v$(cat "${SCRIPT_DIR}/VERSION")"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Ensure ~/.claude/skills exists
mkdir -p "${CLAUDE_DIR}/skills"

# Back up and link skills/deep-research
if [ -e "${SKILLS_TARGET}" ] && [ ! -L "${SKILLS_TARGET}" ]; then
    BACKUP="${SKILLS_TARGET}.backup.$(date +%Y%m%d%H%M%S)"
    echo "Backing up existing skills/deep-research -> ${BACKUP}"
    mv "${SKILLS_TARGET}" "${BACKUP}"
elif [ -L "${SKILLS_TARGET}" ]; then
    echo "Removing existing symlink: ${SKILLS_TARGET}"
    rm "${SKILLS_TARGET}"
fi

ln -s "${SCRIPT_DIR}/skills/deep-research" "${SKILLS_TARGET}"
echo "Linked: skills/deep-research -> ${SKILLS_TARGET}"

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Install complete."
echo ""
echo "Skill installed:"
echo "  /deep-research [topic]    Run 3-stage academic research pipeline"
echo ""
echo "Firecrawl MCP Setup (required):"
echo "  Deep Research uses Firecrawl for web search and scraping."
echo "  You need a Firecrawl API key from https://firecrawl.dev"
echo ""
echo "  Add Firecrawl MCP to your project:"
echo "    claude mcp add firecrawl-mcp -e FIRECRAWL_API_KEY=your-key -- npx -y firecrawl-mcp"
echo ""
echo "  Then restart Claude Code to load the new skill and MCP server."
