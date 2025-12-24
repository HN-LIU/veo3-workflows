#!/usr/bin/env python3
"""
Create a PowerPoint presentation about Claude Skills
"""

from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.enum.text import PP_ALIGN
from pptx.dml.color import RGBColor

# Create presentation
prs = Presentation()
prs.slide_width = Inches(10)
prs.slide_height = Inches(7.5)

# Define colors (Anthropic brand colors)
TITLE_COLOR = RGBColor(31, 41, 55)  # Dark gray
ACCENT_COLOR = RGBColor(102, 126, 234)  # Purple-blue
TEXT_COLOR = RGBColor(71, 85, 105)  # Slate
LIGHT_BG = RGBColor(248, 250, 252)  # Light gray

def add_title_slide(prs, title, subtitle, author="Claude Code Team"):
    """Add a title slide"""
    slide = prs.slides.add_slide(prs.slide_layouts[6])  # Blank layout

    # Add background
    background = slide.shapes.add_shape(1, 0, 0, prs.slide_width, prs.slide_height)
    background.fill.solid()
    background.fill.fore_color.rgb = LIGHT_BG
    background.line.fill.background()

    # Add title
    title_box = slide.shapes.add_textbox(Inches(0.5), Inches(2.5), Inches(9), Inches(1))
    title_frame = title_box.text_frame
    title_frame.text = title
    title_para = title_frame.paragraphs[0]
    title_para.alignment = PP_ALIGN.CENTER
    title_para.font.size = Pt(36)
    title_para.font.bold = True
    title_para.font.color.rgb = TITLE_COLOR

    # Add subtitle
    subtitle_box = slide.shapes.add_textbox(Inches(0.5), Inches(3.8), Inches(9), Inches(0.8))
    subtitle_frame = subtitle_box.text_frame
    subtitle_frame.text = subtitle
    subtitle_para = subtitle_frame.paragraphs[0]
    subtitle_para.alignment = PP_ALIGN.CENTER
    subtitle_para.font.size = Pt(20)
    subtitle_para.font.color.rgb = TEXT_COLOR

    # Add footer
    footer_box = slide.shapes.add_textbox(Inches(0.5), Inches(6.5), Inches(9), Inches(0.5))
    footer_frame = footer_box.text_frame
    footer_frame.text = f"{author} | 2024年12月"
    footer_para = footer_frame.paragraphs[0]
    footer_para.alignment = PP_ALIGN.CENTER
    footer_para.font.size = Pt(12)
    footer_para.font.color.rgb = TEXT_COLOR

def add_content_slide(prs, title, content_points):
    """Add a content slide with bullet points"""
    slide = prs.slides.add_slide(prs.slide_layouts[6])  # Blank layout

    # Add title bar
    title_bar = slide.shapes.add_shape(1, 0, 0, prs.slide_width, Inches(1.2))
    title_bar.fill.solid()
    title_bar.fill.fore_color.rgb = ACCENT_COLOR
    title_bar.line.fill.background()

    # Add title
    title_box = slide.shapes.add_textbox(Inches(0.5), Inches(0.3), Inches(9), Inches(0.7))
    title_frame = title_box.text_frame
    title_frame.text = title
    title_para = title_frame.paragraphs[0]
    title_para.font.size = Pt(28)
    title_para.font.bold = True
    title_para.font.color.rgb = RGBColor(255, 255, 255)

    # Add content
    content_box = slide.shapes.add_textbox(Inches(0.7), Inches(1.6), Inches(8.6), Inches(5))
    text_frame = content_box.text_frame
    text_frame.word_wrap = True

    for i, point in enumerate(content_points):
        if i > 0:
            text_frame.add_paragraph()
        p = text_frame.paragraphs[i]
        p.text = point
        p.font.size = Pt(18)
        p.font.color.rgb = TEXT_COLOR
        p.space_before = Pt(10)
        p.level = 0

# Slide 1: Title
add_title_slide(prs,
    "Claude Skills: 赋能 AI 的模块化扩展能力",
    "从通用助手到领域专家的进化之路"
)

# Slide 2: Introduction
add_content_slide(prs, "什么是 Claude Skills?", [
    "Skills 是模块化的能力扩展包",
    "将通用 AI 转化为领域专家",
    "提供专业化工作流和工具集成",
    "封装企业级领域知识和业务逻辑"
])

# Slide 3: Core Values
add_content_slide(prs, "Skills 的四大核心价值", [
    "1. 专业化工作流 - 多步骤领域特定流程",
    "2. 工具集成 - 特定文件格式和 API 处理",
    "3. 领域知识 - 公司规范、业务逻辑封装",
    "4. 资源打包 - 脚本、文档、模板资产管理"
])

# Slide 4: Use Cases
add_content_slide(prs, "Skills 常见应用场景", [
    "文档处理: PDF、DOCX、PPTX、XLSX 全格式支持",
    "前端开发: UI 设计、代码生成、组件构建",
    "算法艺术: p5.js 创意编程和视觉设计",
    "品牌规范: 统一企业视觉设计标准",
    "MCP 构建: Model Context Protocol 服务器开发"
])

# Slide 5: Architecture
add_content_slide(prs, "Skills 结构解析", [
    "SKILL.md (必需文件)",
    "  ├── YAML frontmatter (name, description)",
    "  └── Markdown 指令",
    "",
    "Bundled Resources (可选资源)",
    "  ├── scripts/ - 可执行代码 (Python/Bash等)",
    "  ├── references/ - 参考文档和详细指南",
    "  └── assets/ - 模板、图标、字体等",
    "",
    "渐进式加载机制: Metadata → SKILL.md → Resources"
])

# Slide 6: Official Examples
add_content_slide(prs, "官方 Skills 使用案例", [
    "案例 1: PDF 处理技能",
    "  • 提取文本和表格数据",
    "  • 填写和编辑 PDF 表单",
    "  • 合并与拆分文档",
    "",
    "案例 2: XLSX 数据分析",
    "  • 公式计算和数据操作",
    "  • 数据可视化生成",
    "  • 格式化输出和报表生成"
])

# Slide 7: Custom Skills - Part 1
add_content_slide(prs, "创建自定义 Skills (1/2)", [
    "1. 定义技能边界",
    "     • 明确技能的适用场景",
    "     • 收集具体的用户使用案例",
    "",
    "2. 设计工作流程",
    "     • 规划清晰的步骤流程",
    "     • 识别关键决策点和分支",
    "",
    "3. 编写元数据",
    "     • 精准的 name 和 description",
    "     • 使用第三人称描述风格"
])

# Slide 8: Custom Skills - Part 2
add_content_slide(prs, "创建自定义 Skills (2/2)", [
    "标准目录结构:",
    "  skill-name/",
    "    ├── SKILL.md          # 核心指令 (<5k 词)",
    "    ├── scripts/          # 可执行脚本",
    "    ├── references/       # 详细参考文档",
    "    └── assets/           # 输出资源文件",
    "",
    "编写原则:",
    "  • SKILL.md 保持精简核心",
    "  • 详细内容放入 references",
    "  • 避免信息重复"
])

# Slide 9: Best Practices
add_content_slide(prs, "Skills 开发最佳实践", [
    "✓ 描述质量关键性",
    "     • 明确触发条件和使用场景",
    "     • 具体化，避免模糊描述",
    "",
    "✓ 内容组织原则",
    "     • 渐进式披露，按需加载",
    "     • 单一数据源，避免重复",
    "",
    "✓ 测试与迭代",
    "     • 收集用户反馈",
    "     • 持续优化改进"
])

# Slide 10: Future Trends
add_content_slide(prs, "Skills 的未来趋势", [
    "• 社区生态繁荣 - 更多第三方 Skills 贡献",
    "• 跨技能协作 - 多个 Skills 组合使用",
    "• AI 辅助创建 - 自动化技能开发流程",
    "• 企业级应用 - 定制化商业解决方案",
    "",
    "总结: Skills 正在重塑 AI 的能力边界，",
    "从通用助手向领域专家转变"
])

# Save presentation
output_path = "/Users/hn/暂存文件/codes/n8n-xhs/new/veo3-workflows/Claude_Skills_介绍.pptx"
prs.save(output_path)
print(f"Presentation saved to: {output_path}")
