/**
 * lighthouse-articles.test.js
 * Runs a Lighthouse performance and accessibility audit on the /articles page.
 * Generates: performance-reports/articles-lighthouse.json
 *
 * Usage: node tests/performance/lighthouse-articles.test.js
 */

import puppeteer from 'puppeteer';
import lighthouse from 'lighthouse';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');

const APP_URL = process.env.APP_URL || 'http://localhost:4173';
const PAGE_URL = `${APP_URL}/articles`;
const REPORTS_DIR = path.join(ROOT, 'performance-reports');
const REPORT_FILE = path.join(REPORTS_DIR, 'articles-lighthouse.json');

// Performance budget thresholds
const BUDGET = {
  performance: 0.85,
  accessibility: 0.90,
  fcp: 2000,   // ms
  lcp: 2500,   // ms
  cls: 0.1,
  tbt: 300,    // ms
};

async function runAudit() {
  console.log('\n═══════════════════════════════════════════════════════');
  console.log('  📊 Lighthouse Audit — Articles Page');
  console.log('═══════════════════════════════════════════════════════\n');
  console.log(`  Target URL : ${PAGE_URL}`);
  console.log(`  Report     : ${REPORT_FILE}\n`);

  let browser;

  try {
    // Launch Puppeteer with remote debugging enabled
    browser = await puppeteer.launch({
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-gpu',
      ],
      defaultViewport: { width: 1350, height: 940 },
    });

    // Navigate to the page and wait for network idle
    const page = await browser.newPage();
    await page.goto(PAGE_URL, { waitUntil: 'networkidle0', timeout: 60000 });
    console.log('  ✅ Page loaded successfully\n');

    // Extract the debugging port from the browser's WebSocket endpoint
    const wsEndpoint = browser.wsEndpoint();
    const port = new URL(wsEndpoint).port;

    // Run Lighthouse audit
    console.log('  ⏳ Running Lighthouse audit (this may take 30–60 seconds)…\n');
    const runnerResult = await lighthouse(PAGE_URL, {
      port,
      output: 'json',
      logLevel: 'error',
      onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
      formFactor: 'desktop',
      screenEmulation: {
        mobile: false,
        width: 1350,
        height: 940,
        deviceScaleFactor: 1,
        disabled: false,
      },
      throttlingMethod: 'simulate',
      throttling: {
        rttMs: 40,
        throughputKbps: 10240,
        cpuSlowdownMultiplier: 1,
        requestLatencyMs: 0,
        downloadThroughputKbps: 0,
        uploadThroughputKbps: 0,
      },
    });

    const { lhr } = runnerResult;

    // Ensure reports directory exists
    if (!fs.existsSync(REPORTS_DIR)) {
      fs.mkdirSync(REPORTS_DIR, { recursive: true });
    }

    // Write the full Lighthouse report
    fs.writeFileSync(REPORT_FILE, JSON.stringify(lhr, null, 2));
    console.log(`  ✅ Report saved → ${REPORT_FILE}\n`);

    // ─── Extract Key Metrics ─────────────────────────────────────────────────
    const perfScore = lhr.categories.performance?.score ?? 0;
    const a11yScore = lhr.categories.accessibility?.score ?? 0;
    const bpScore   = lhr.categories['best-practices']?.score ?? 0;
    const seoScore  = lhr.categories.seo?.score ?? 0;

    const fcp = lhr.audits['first-contentful-paint']?.numericValue ?? Infinity;
    const lcp = lhr.audits['largest-contentful-paint']?.numericValue ?? Infinity;
    const cls = lhr.audits['cumulative-layout-shift']?.numericValue ?? Infinity;
    const tbt = lhr.audits['total-blocking-time']?.numericValue ?? Infinity;
    const si  = lhr.audits['speed-index']?.numericValue ?? Infinity;

    // ─── Print Results ───────────────────────────────────────────────────────
    console.log('  ┌─────────────────────────────────────────────────┐');
    console.log('  │            LIGHTHOUSE SCORES                    │');
    console.log('  ├─────────────────────────────────────────────────┤');
    console.log(`  │  Performance    : ${String(Math.round(perfScore * 100)).padStart(3)}  (target: ≥ ${BUDGET.performance * 100})           │`);
    console.log(`  │  Accessibility  : ${String(Math.round(a11yScore * 100)).padStart(3)}  (target: ≥ ${BUDGET.accessibility * 100})           │`);
    console.log(`  │  Best Practices : ${String(Math.round(bpScore * 100)).padStart(3)}                               │`);
    console.log(`  │  SEO            : ${String(Math.round(seoScore * 100)).padStart(3)}                               │`);
    console.log('  ├─────────────────────────────────────────────────┤');
    console.log('  │            CORE WEB VITALS                      │');
    console.log('  ├─────────────────────────────────────────────────┤');
    console.log(`  │  FCP  : ${(fcp / 1000).toFixed(2)}s   (budget: ≤ ${BUDGET.fcp / 1000}s)                 │`);
    console.log(`  │  LCP  : ${(lcp / 1000).toFixed(2)}s   (budget: ≤ ${BUDGET.lcp / 1000}s)                 │`);
    console.log(`  │  CLS  : ${cls.toFixed(4)}   (budget: ≤ ${BUDGET.cls})                │`);
    console.log(`  │  TBT  : ${Math.round(tbt)}ms     (budget: ≤ ${BUDGET.tbt}ms)              │`);
    console.log(`  │  SI   : ${(si / 1000).toFixed(2)}s                                   │`);
    console.log('  └─────────────────────────────────────────────────┘\n');

    // ─── Budget Checks ───────────────────────────────────────────────────────
    const checks = [
      { name: 'Performance Score ≥ 85', pass: perfScore >= BUDGET.performance },
      { name: 'Accessibility Score ≥ 90', pass: a11yScore >= BUDGET.accessibility },
      { name: `FCP ≤ ${BUDGET.fcp}ms`, pass: fcp <= BUDGET.fcp },
      { name: `LCP ≤ ${BUDGET.lcp}ms`, pass: lcp <= BUDGET.lcp },
      { name: `CLS ≤ ${BUDGET.cls}`, pass: cls <= BUDGET.cls },
      { name: `TBT ≤ ${BUDGET.tbt}ms`, pass: tbt <= BUDGET.tbt },
    ];

    console.log('  ─── Budget Results ──────────────────────────────────\n');
    let allPassed = true;
    for (const check of checks) {
      const icon = check.pass ? '✅' : '❌';
      console.log(`  ${icon} ${check.name}`);
      if (!check.pass) allPassed = false;
    }

    console.log('\n  ───────────────────────────────────────────────────');
    if (allPassed) {
      console.log('  🎉 ALL BUDGET CHECKS PASSED!');
    } else {
      console.log('  ⚠️  Some budget checks did not pass. See details above.');
    }
    console.log('  ═══════════════════════════════════════════════════\n');

    await browser.close();
    process.exit(allPassed ? 0 : 1);

  } catch (error) {
    console.error('\n  ❌ Audit failed with error:\n', error.message, '\n');
    if (browser) {
      await browser.close().catch(() => {});
    }
    process.exit(1);
  }
}

runAudit();
