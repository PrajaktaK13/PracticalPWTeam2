/*
Built-in fixtures: browser, context, and page
These three are closely related. If you understand their relationship,
you'll understand how Playwright manages browser sessions and test isolation.

Think of it like this:
- Browser: The actual browser application, such as Chromium.
- Context: An isolated browser session inside that browser.
- Page: An individual browser tab inside a context.
The hierarchy is:
Browser
   |
   |---- Context 1
   |       |---- Page 1 (Tab 1)
   |       |---- Page 2 (Tab 2)
   |
   |---- Context 2
           |---- Page 3 (Tab 1)
           |---- Page 4 (Tab 2)


Notice:
- One browser can have multiple contexts.
- One context can have multiple pages.
- Pages within the same context share cookies and local storage for the same origin.
- Different contexts have isolated browser storage.
*/

/* browser fixture:  browser gives you access to the launched browser instance.
 When do we use it?

When we need to create browser contexts manually, manage multiple sessions, or create isolated browser sessions.
*/

// Ex:

const { test, expect } = require('@playwright/test');

test('Browser fixture', async ({ browser }) => {

    console.log(browser.browserType().name());

});

/*
context fixture: context represents an isolated browser session.
*/

test('Context fixture', async ({ context }) => {

    const page = await context.newPage();

    await page.goto('https://the-internet.herokuapp.com/login');

});

/*
Here:
- Playwright provides the context.
- We create a new page inside that context.
- The page belongs to the same context provided by Playwright.

When do we use it?
When we need multiple pages in the same session or want to manage browser session settings.
*/
/*
page fixture: page represents one browser tab.
*/

test('Page fixture', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/login');

});

/*
Playwright automatically creates the page and its associated context.

When do we use it?

For most regular UI automation tests involving clicking, filling fields, validating elements, etc.

Practical comparison

Fixture             	Represents	                    Main purpose
browser	             Browser instance	           Create/manage contexts
context	              Browser session	        Manage pages and session state
page	                Browser tab	               Interact with web elements

*/
test('Browser Context and Page Demo', async ({ browser }) => {

    // Create first browser context
    const context1 = await browser.newContext();

    // Create two pages in the same context
    const page1 = await context1.newPage();
    const page2 = await context1.newPage();

    // Create second browser context
    const context2 = await browser.newContext();

    // Create a page in second context
    const page3 = await context2.newPage();

    console.log('Page 1 URL:', page1.url());
    console.log('Page 2 URL:', page2.url());
    console.log('Page 3 URL:', page3.url());

    await context1.close();
    await context2.close();

});

/*
Why does Playwright create a new BrowserContext for every test?

Imagine you have two login tests.
- Test 1: Login with a valid username and password.
- Test 2: Login with an invalid username and password.

Suppose both tests use the same browser context.

After Test 1 logs in, the browser may store authentication cookies or other session data.

When Test 2 starts, it might still have access to that login session.

This can affect the result of Test 2.

To avoid this, Playwright uses a separate BrowserContext for each test by default.

1. How does test isolation work?
One browser instance

Test 1
Context 1
Cookies: User A logged in
Page 1


Test 2
Context 2
Cookies: No login session
Page 2

Session data is isolated between contexts.

Even though both contexts belong to the same browser instance, 
their cookies, local storage and other browser session data are isolated.
*/



test('Test 1 - Store data in local storage', async ({ page }) => {

    await page.goto('https://example.com');

    await page.evaluate(() => {
        localStorage.setItem('username', 'Prajakta');
    });

    const username = await page.evaluate(() => {
        return localStorage.getItem('username');
    });

    console.log('Test 1 username:', username);

    expect(username).toBe('Prajakta');
});

test('Test 2 - Check local storage', async ({ page }) => {

    await page.goto('https://example.com');

    const username = await page.evaluate(() => {
        return localStorage.getItem('username');
    });

    console.log('Test 2 username:', username);

    expect(username).toBeNull();
});

/*
Why does Playwright create a new BrowserContext for every test?

"Playwright creates a separate BrowserContext for each test to ensure test isolation. 
Each context has independent cookies, local storage and browser session data. 
This prevents one test's execution from affecting another test and makes tests more reliable."
*/