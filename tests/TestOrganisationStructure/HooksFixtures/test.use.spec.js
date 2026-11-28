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


// test level should be done.
// study in deep test.use

// test level:

// Only this describe block receives these configurations
test.describe('Single Test Configuration', () => {

    test.use({

        // 1. Viewport
        viewport: {
            width: 375,
            height: 667
        },

        // 2. Base URL
        baseURL: 'https://www.google.com',

        // 3. Permissions
        permissions: ['geolocation'],

        // 4. Locale
        locale: 'en-US',

        // 5. Timezone
        timezoneId: 'Asia/Kolkata',

        // 6. Color scheme
        colorScheme: 'dark',

        // 7. Authentication state
        // storageState: 'auth.json',

        // 8. HTTPS errors
        ignoreHTTPSErrors: true

    });

    test('Verify all test.use configurations', async ({ page, context }) => {

        await page.goto('/');

        const viewport = page.viewportSize();

        console.log('Width:', viewport.width);
        console.log('Height:', viewport.height);

        console.log(
            'Locale:',
            await page.evaluate(() => navigator.language)
        );

        console.log(
            'Timezone:',
            await page.evaluate(() =>
                Intl.DateTimeFormat().resolvedOptions().timeZone
            )
        );

        console.log(
            'Dark mode:',
            await page.evaluate(() =>
                window.matchMedia('(prefers-color-scheme: dark)').matches
            )
        );

        console.log(
            'Permissions:',
            await context.grantedPermissions);

        expect(viewport.width).toBe(375);
        expect(viewport.height).toBe(667);

    });

});

// This test does NOT receive the describe-level test.use() settings
test('Another test without mobile configuration', async ({ page }) => {

    await page.goto('https://www.google.com');

    console.log('Default project viewport:', page.viewportSize());

});



/*

Difference between use() and test.use()

use()	                                test.use()
Used inside custom fixture	      Used in test files/scopes
Provides a fixture value	      Configures fixture options
await use(page)	                  test.use({ viewport: ... })
*/