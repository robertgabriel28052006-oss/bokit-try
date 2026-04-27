const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({
    viewport: { width: 414, height: 896 } // iPhone XR/11 size
  });

  await page.goto('file://' + process.cwd() + '/index.html', { waitUntil: 'networkidle' });

  // Wait longer for the preloader and let scrolltrigger init
  await page.waitForTimeout(1000);

  // Need to dispatch a scroll event to trigger GSAP
  await page.evaluate(() => {
    window.scrollTo(0, document.body.scrollHeight / 1.5);
  });
  await page.waitForTimeout(1000);

  await page.screenshot({ path: 'screenshot_middle_mobile.png' });

  await browser.close();
})();
