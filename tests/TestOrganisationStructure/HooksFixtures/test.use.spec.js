/*
test.use() allows us to configure built-in fixture options for tests.

For example, suppose:
- Desktop tests need a 1280 × 720 viewport.
- Mobile tests need a 375 × 667 viewport.
- Some tests need a particular locale or browser permission.
Instead of configuring these options globally, we can use test.use() for a particular test file or describe block.
*/

// Where can we use test.use(): There are two common places:

// A. File level:

const { test, expect } = require('@playwright/test');

test.use({
    viewport: {
        width: 375,
        height: 667
    }
});

test('Mobile viewport demo', async ({ page }) => {

    await page.goto('https://www.google.com');

    const viewport = page.viewportSize();

    console.log('Width:', viewport.width);
    console.log('Height:', viewport.height);

    expect(viewport.width).toBe(375);
    expect(viewport.height).toBe(667);

});

// B. Describe block level

test.describe('Mobile Tests', () => {

    test.use({
        viewport: { width: 375, height: 667 }
    });

    test('Mobile test 1', async ({ page }) => {
        await page.goto('https://www.google.com');
    });

    test('Mobile test 2', async({page})=>{
        await page.goto('https://www.gmail.com');
    })

});

/*
Difference between use() and test.use()

use()	                                test.use()
Used inside custom fixture	      Used in test files/scopes
Provides a fixture value	      Configures fixture options
await use(page)	                  test.use({ viewport: ... })
*/