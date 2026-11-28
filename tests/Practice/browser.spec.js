const {test, expect, chromium, devices}= require('@playwright/test');

test('test browser and context', async()=>{

    const browser = await chromium.launch({
        headless : false,
        args:['--start-maximized']
    });

    const context= await browser.newContext({
        viewport: {
            width: 1280,
            height: 720
        }
    });

    const page = await context.newPage();    

    await page.setViewportSize({
        width:720,
        height:320
    });

    await page.goto("https://www.google.com");

    await expect(page).toHaveTitle('Google');

    console.log(page.viewportSize());

});

test.use({
    ...devices['iPhone 13']
});

test('test device emulation', async ({page})=>{
    await page.goto("https://www.google.com");

    console.log('ViewPort: ', page.viewportSize());
});