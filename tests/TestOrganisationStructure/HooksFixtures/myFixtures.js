/*
What is a custom fixture?
So far, you've used Playwright's built-in fixtures:
test('Login test', async ({ page }) => {
    await page.goto('https://example.com');
});


Here, Playwright automatically provides the page fixture.

But imagine you have 50 test cases, and all of them need:
- A logged-in user.
- A common application URL.
- A reusable test-data object.
- A database connection or API helper.
Would you write the same setup code in every test?

No! We can create our own reusable fixtures. These are called custom fixtures.

Interview definition:

A custom fixture is a user-defined reusable setup mechanism in Playwright that provides 
required resources or functionality to tests and manages their setup and teardown lifecycle.

2. Real-life example:

Imagine a hotel:
- Playwright's built-in fixture: The hotel provides a standard room.
- Custom fixture: You request a room with breakfast, Wi-Fi and airport pickup.
- The hotel prepares these services before your stay and handles cleanup when you leave.

Similarly, we can create a custom fixture that automatically logs in before a test and performs cleanup afterward.

3. How do we create a custom fixture?
We use test.extend().

*/

// const { test: base, expect } = require('@playwright/test');

// const test = base.extend({

//     appName: async ({}, use) => {

//         const name = 'My Playwright Application';

//         await use(name);

//     }

// });

// module.exports = { test, expect };

/*
Let's understand every part.

Code	                                      Meaning
base	                         Original Playwright test object
base.extend()	                 Used to create custom fixtures
appName	                            Name of our custom fixture
async ({}, use)	                      Fixture setup function
await use(name)	                   Provides the value to the test
module.exports	             Makes our extended test available to other files

Important: What is use()?

Think of use() as a bridge between the fixture and the test.

- Before use(): Fixture setup.
- At use(): The test receives the fixture value.
- After use(): Fixture teardown.
We'll explore this lifecycle in depth.
*/


const { test: base } = require('@playwright/test');

const test = base.extend({

    googlePage: async ({page}, use) => {
      
        await page.goto("https://www.google.com");   
        await use(page); 
    },

    testRole: async({}, use)=>{
        await use ('Automation QA');
    }

});

module.exports = { test};

/*
Understand the difference
Name	                  What is it?
page	                Built-in fixture
browser	                 Built-in fixture
myFixture	             Custom fixture
use	           Special function provided by Playwright
*/














