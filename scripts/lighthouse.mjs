import { spawn } from 'node:child_process';
import { mkdir, readFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import { setTimeout } from 'node:timers/promises';

const origin = 'http://localhost:4174';
const server = spawn(process.execPath, ['scripts/serve-build.mjs'], {
  env: { ...process.env, PORT: '4174' },
  stdio: 'inherit',
});

async function waitForServer() {
  for (let tries = 0; tries < 30; tries++) {
    if (server.exitCode !== null) throw new Error('Preview server stopped');
    const response = await fetch(origin).catch(() => null);
    if (response?.ok) return;
    await setTimeout(200);
  }
  throw new Error('Preview server did not start');
}

function audit(path, output) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [
      'node_modules/lighthouse/cli/index.js',
      origin + path,
      '--quiet',
      '--chrome-flags=--headless --no-sandbox --disable-dev-shm-usage',
      '--output=json',
      '--output-path=' + output,
    ], {
      env: { ...process.env, CHROME_PATH: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || chromium.executablePath() },
      stdio: 'inherit',
    });
    child.once('error', reject);
    child.once('exit', code => code === 0 ? resolve() : reject(new Error(`Lighthouse exited with code ${code}`)));
  });
}

try {
  await waitForServer();
  await mkdir('lighthouse-results', { recursive: true });
  const limits = { performance: 0.85, accessibility: 0.95, 'best-practices': 0.95, seo: 0.95 };
  for (const [path, name] of [['/', 'home'], ['/business-loan', 'business-loan'], ['/emi-calculator', 'emi-calculator']]) {
    const file = `lighthouse-results/${name}.json`;
    await audit(path, file);
    const { categories, runtimeError } = JSON.parse(await readFile(file, 'utf8'));
    if (runtimeError) throw new Error(runtimeError.message);
    for (const [category, minimum] of Object.entries(limits)) {
      const score = categories[category].score;
      console.log(`${name} ${category}: ${Math.round(score * 100)}`);
      if (score < minimum) process.exitCode = 1;
    }
  }
} finally {
  server.kill();
}
