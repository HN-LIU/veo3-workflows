---
name: infopic-skill
description: Use this skill when the user asks to "生成信息图", "create infographic", "make infopic", mentions "信息图", or requests to convert text content into visual infographic format.
version: 1.0.0
license: MIT
allowed-tools: Bash, Read, Write, Glob
---

# Infographic Generation Skill

## Purpose

Generate professional infographic images from text input. This skill handles content search (for keywords), HTML-based infographic generation, and automatic screenshot capture using Playwright.

## Trigger Conditions

Activate this skill when:
- User explicitly requests "生成信息图" or "create infographic"
- User mentions "信息图" or "infographic" in context of creating visual content
- User provides text/keywords that need to be converted into visual format
- User requests "infopic" generation

## Workflow

### Step 1: Input Analysis

Examine user input to determine:
- **Direct Content**: User provides full text/paragraphs to visualize
- **Keywords**: User provides keywords requiring prior search and content gathering

For keyword input, proceed to Step 1a. For direct content, skip to Step 2.

#### Step 1a: Content Search (Keywords Only)

When input consists of keywords rather than full content:

1. Use web search to gather relevant information about the keywords
2. Synthesize search results into coherent content
3. Extract key points, statistics, and structured information suitable for infographic visualization
4. Organize findings into logical sections (introduction, main points, conclusion)

### Step 2: Load Prompt Template

Read the prompt template from `references/生成信息图提示词.md` at runtime. This file contains:
- HTML structure guidelines
- Visual design principles
- Content formatting instructions
- Styling and layout specifications

**Critical**: Always read this file dynamically during skill execution. Do not hardcode its content.

### Step 3: Generate HTML Infographic

Execute the generation script with the prepared content:

```bash
node scripts/generate.mjs "<content>" "<output-path>"
```

The script will:
1. Load the prompt template from `references/生成信息图提示词.md`
2. Use the template and content to generate a styled HTML infographic
3. Save the HTML file to `生成结果信息图/` directory with timestamp naming
4. Return the absolute path to the generated HTML file

### Step 4: Screenshot with Playwright

Capture the HTML as an image:

```bash
node scripts/screenshot.mjs "<html-path>"
```

The screenshot script will:
1. Launch Playwright browser (headless mode)
2. Navigate to the local HTML file
3. Take a full-page screenshot
4. Save the image to `生成结果信息图/` directory
5. Return the absolute path to the saved image

## File Structure

```
.claude-plugin/infopic-skill/
├── .claude-plugin/
│   └── plugin.json
├── skills/infopic-skill/
│   ├── SKILL.md
│   ├── scripts/
│   │   ├── generate.mjs      # HTML generation script
│   │   └── screenshot.mjs    # Playwright screenshot script
│   └── references/
│       └── 生成信息图提示词.md  # Prompt template
└── 生成结果信息图/            # Output directory
```

## Output Locations

- **HTML files**: `.claude-plugin/infopic-skill/生成结果信息图/infographic-[timestamp].html`
- **Image files**: `.claude-plugin/infopic-skill/生成结果信息图/infographic-[timestamp].png`

## Example Usage

**Direct content**:
```
User: 请生成一个关于"人工智能发展历程"的信息图
→ Generate HTML with provided content
→ Screenshot and save
```

**Keyword input**:
```
User: 用"GPT技术"生成信息图
→ Search web for GPT technology information
→ Synthesize content from search results
→ Generate HTML with synthesized content
→ Screenshot and save
```

## Implementation Notes

- All scripts use ES modules (.mjs extension)
- Dependencies managed via pnpm
- Timestamp format: `YYYY-MM-DD-HHmmss`
- Playwright uses chromium browser in headless mode
- Screenshots capture full page at 1920x1080 viewport
