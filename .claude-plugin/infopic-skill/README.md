# Infopic Skill

生成信息图的 Claude Skill，支持将文本内容转换为美观的 HTML 信息图并截图保存。

## 功能

- **内容搜索** - 当输入关键词时，自动搜索相关内容
- **HTML 生成** - 基于提示词模板生成美观的信息图 HTML
- **自动截图** - 使用 Playwright 将 HTML 转换为 PNG 图片

## 安装

```bash
cd .claude-plugin/infopic-skill
pnpm install
npx playwright install chromium
```

## 目录结构

```
.claude-plugin/infopic-skill/
├── .claude-plugin/
│   └── plugin.json          # Plugin 元数据
├── skills/infopic-skill/
│   ├── SKILL.md             # Skill 定义文件
│   ├── scripts/
│   │   ├── generate.mjs     # HTML 生成脚本
│   │   └── screenshot.mjs   # 截图脚本
│   └── references/
│       └── 生成信息图提示词.md  # 提示词模板
├── 生成结果信息图/            # 输出目录
├── package.json
└── README.md
```

## 使用方式

### 通过 Claude Code

直接在对话中：

```
请生成一个关于"人工智能发展历程"的信息图
```

或

```
用"GPT技术"生成信息图
```

### 直接运行脚本

```bash
# 生成 HTML
node scripts/generate.mjs "你的内容"

# 截图
node scripts/screenshot.mjs "/path/to/html/file"
```

## 输出位置

生成的文件保存在 `生成结果信息图/` 目录：

- `infographic-[timestamp].html` - HTML 信息图
- `infographic-[timestamp].png` - PNG 截图

## 配置

### 提示词模板

编辑 `references/生成信息图提示词.md` 来自定义生成风格。

### 样式调整

编辑 `scripts/generate.mjs` 中的 CSS 样式来自定义外观。

## 依赖

- **playwright** - 浏览器自动化截图
- **node:fs** - 文件系统操作
- **node:path** - 路径处理

## License

MIT
