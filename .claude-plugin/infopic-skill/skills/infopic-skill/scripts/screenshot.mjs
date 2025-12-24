#!/usr/bin/env node

/**
 * HTML Screenshot Capture with Playwright
 *
 * Usage: node screenshot.mjs "<html-file-path>"
 *
 * This script opens an HTML file in a headless browser and captures a screenshot.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { chromium } from 'playwright';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Parse command line arguments
const args = process.argv.slice(2);

if (args.length === 0) {
  console.error('Error: HTML file path argument is required');
  console.error('Usage: node screenshot.mjs "<html-file-path>"');
  process.exit(1);
}

const htmlPath = args[0];

// Verify the HTML file exists
if (!fs.existsSync(htmlPath)) {
  console.error(`Error: HTML file not found: ${htmlPath}`);
  process.exit(1);
}

// Generate output image path
const htmlDir = path.dirname(htmlPath);
const htmlFileName = path.basename(htmlPath, '.html');
const screenshotPath = path.join(htmlDir, `${htmlFileName}.png`);

/**
 * Capture screenshot of HTML file
 */
async function captureScreenshot(htmlPath, outputPath) {
  let browser = null;

  try {
    // Launch browser in headless mode
    browser = await chromium.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const context = await browser.newContext({
      viewport: { width: 1920, height: 1080 },
      deviceScaleFactor: 2 // Retina-quality screenshots
    });

    const page = await context.newPage();

    // Load the HTML file
    const fileUrl = `file://${path.resolve(htmlPath)}`;
    await page.goto(fileUrl, {
      waitUntil: 'networkidle'
    });

    // Wait a bit for any animations or styles to settle
    await page.waitForTimeout(500);

    // Get page dimensions for full page screenshot
    const bodyHandle = await page.$('body');
    const { height } = await bodyHandle.boundingBox();

    // Take full page screenshot
    await page.screenshot({
      path: outputPath,
      fullPage: true
    });

    // Output absolute path
    console.log(path.resolve(outputPath));

  } catch (error) {
    console.error(`Error capturing screenshot: ${error.message}`);
    process.exit(1);
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

// Execute screenshot capture
await captureScreenshot(htmlPath, screenshotPath);
