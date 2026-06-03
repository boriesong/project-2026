---
name: figma-mcp-unavailable
description: Figma MCP design-context/screenshot tools are not callable from this agent despite the server showing "Connected"
metadata:
  type: project
---

In this environment the Figma MCP tools (`get_design_context`, `get_screenshot`, `get_code`, etc.) are NOT callable from the figma-implementer sub-agent — every attempt returns "No such tool available", even though `claude mcp list` shows `claude.ai Figma` as Connected.

**Why:** The MCP server is registered at the CLI/host level but its tool surface is not bound into this agent's available tool set (only Read/Write/Edit/Bash plus instruction text blocks are exposed).

**How to apply:** When asked to implement a Figma frame, do not assume live Figma fetch will work. Reconstruct the exact design content from authoritative in-repo sources instead: the existing component `.stories.tsx` files contain the real Korean copy and each carries the source `parameters.design.url` (same fileKey `4KU6pBQi5NMtAsciEC6xCp`). These stories were built 1:1 from the same frames, so they are the reliable content reference. Flag to the user any section that had to be inferred. See [[home-page-conventions]].
