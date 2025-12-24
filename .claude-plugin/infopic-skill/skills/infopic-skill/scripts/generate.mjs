#!/usr/bin/env node

/**
 * Infographic HTML Generator
 *
 * Usage: node generate.mjs "<content>"
 *
 * This script reads the prompt template and generates a styled HTML infographic.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Parse command line arguments
const args = process.argv.slice(2);

if (args.length === 0) {
  console.error('Error: Content argument is required');
  console.error('Usage: node generate.mjs "<content>"');
  process.exit(1);
}

const content = args[0];

// Get script directory and output paths
const skillDir = path.dirname(__dirname);
const outputDir = path.join(skillDir, '..', '..', '..', '生成结果信息图');
const templatePath = path.join(skillDir, 'references', '生成信息图提示词.md');

// Ensure output directory exists
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Generate timestamp for filename
const now = new Date();
const timestamp = now.toISOString().replace(/[:.]/g, '-').slice(0, 19);
const htmlFileName = `infographic-${timestamp}.html`;
const htmlPath = path.join(outputDir, htmlFileName);

/**
 * Generate HTML content based on the input
 * This is a simplified generator - in production, you'd use an LLM to generate
 * more sophisticated HTML based on the template
 */
function generateHTML(content) {
  // Extract potential structure from content (basic analysis)
  const lines = content.split('\n').filter(line => line.trim());
  const title = lines[0] || '信息图';
  const paragraphs = lines.slice(1).filter(line => line.length > 10);

  // Generate cards from content
  const cards = paragraphs.slice(0, 4).map((para, idx) => {
    const icons = ['💡', '📊', '🎯', '🚀', '📈', '✨', '🔍', '💎'];
    const icon = icons[idx % icons.length];
    return `
        <div class="card">
            <div class="card-icon">${icon}</div>
            <h3>要点 ${idx + 1}</h3>
            <p>${escapeHtml(para)}</p>
        </div>`;
  }).join('\n');

  // Check if content contains numbers/stats
  const numberPattern = /\d+%?|\d+\.\d+%/g;
  const numbers = content.match(numberPattern) || [];
  const statsHTML = numbers.slice(0, 4).map((num, idx) => {
    const colors = [
      '--from: #667eea; --to: #764ba2',
      '--from: #f093fb; --to: #f5576c',
      '--from: #4facfe; --to: #00f2fe',
      '--from: #43e97b; --to: #38f9d7'
    ];
    return `
        <div class="stat-card" style="${colors[idx % colors.length]}">
            <div class="stat-number">${num}</div>
            <div class="stat-label">数据 ${idx + 1}</div>
        </div>`;
  }).join('\n');

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escapeHtml(title)}</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
            background: linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%);
            padding: 40px;
            line-height: 1.6;
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
        }

        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 48px;
            border-radius: 24px;
            text-align: center;
            margin-bottom: 32px;
            box-shadow: 0 20px 40px -10px rgba(102, 126, 234, 0.4);
        }

        .header h1 {
            font-size: 42px;
            margin-bottom: 12px;
            font-weight: 700;
        }

        .header .subtitle {
            font-size: 18px;
            opacity: 0.9;
        }

        .intro {
            background: white;
            padding: 32px;
            border-radius: 16px;
            margin-bottom: 32px;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }

        .intro p {
            color: #475569;
            font-size: 18px;
        }

        ${statsHTML ? `
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            gap: 20px;
            margin-bottom: 32px;
        }

        .stat-card {
            background: linear-gradient(135deg, var(--from) 0%, var(--to) 100%);
            padding: 24px;
            border-radius: 16px;
            text-align: center;
            color: white;
            box-shadow: 0 10px 20px -5px rgba(0, 0, 0, 0.2);
        }

        .stat-number {
            font-size: 36px;
            font-weight: bold;
            margin-bottom: 8px;
        }

        .stat-label {
            font-size: 14px;
            opacity: 0.9;
        }
        ` : ''}

        .cards-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 24px;
            margin-bottom: 32px;
        }

        .card {
            background: white;
            padding: 28px;
            border-radius: 16px;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
            transition: transform 0.2s;
        }

        .card:hover {
            transform: translateY(-4px);
            box-shadow: 0 12px 24px -5px rgba(0, 0, 0, 0.15);
        }

        .card-icon {
            font-size: 36px;
            margin-bottom: 16px;
        }

        .card h3 {
            color: #1e293b;
            font-size: 20px;
            margin-bottom: 12px;
            font-weight: 600;
        }

        .card p {
            color: #64748b;
            font-size: 15px;
        }

        .content-section {
            background: white;
            padding: 32px;
            border-radius: 16px;
            margin-bottom: 32px;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }

        .content-section h2 {
            color: #1e293b;
            font-size: 24px;
            margin-bottom: 16px;
            font-weight: 600;
        }

        .content-section p {
            color: #475569;
            font-size: 16px;
            margin-bottom: 12px;
        }

        .footer {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 32px;
            border-radius: 16px;
            text-align: center;
            box-shadow: 0 10px 20px -5px rgba(102, 126, 234, 0.3);
        }

        .footer p {
            font-size: 14px;
            opacity: 0.9;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>${escapeHtml(title)}</h1>
            <div class="subtitle">Information Graph</div>
        </div>

        ${statsHTML ? `
        <div class="stats-grid">
            ${statsHTML}
        </div>
        ` : ''}

        <div class="cards-grid">
            ${cards}
        </div>

        <div class="content-section">
            <h2>详细内容</h2>
            ${paragraphs.slice(4).map(p => `<p>${escapeHtml(p)}</p>`).join('')}
        </div>

        <div class="footer">
            <p>Generated by Infopic Skill | ${new Date().toLocaleString('zh-CN')}</p>
        </div>
    </div>
</body>
</html>`;
}

/**
 * Escape HTML special characters
 */
function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}

// Generate and save HTML
const htmlContent = generateHTML(content);
fs.writeFileSync(htmlPath, htmlContent, 'utf8');

// Output absolute path for further processing
console.log(path.resolve(htmlPath));
