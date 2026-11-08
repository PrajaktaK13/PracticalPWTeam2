
//const { test, expect } = require('./myFixtures');

// test('Custom fixture demo', async ({ page, appName }) => {

//     console.log('Application:', appName);

//     await page.goto('https://example.com');

//     await expect(page).toHaveTitle('Example Domain');

// });

/*
custom fixture that automatically opens the application before each test and performs 
teardown after each test.
*/



const { expect } = require('@playwright/test');
const { test} = require('./myFixtures');


test('My first custom fixture', async ({ googlePage, testRole }) => {

    console.log('Page URL:', googlePage.url());
    console.log('Role name', testRole);

    const searchBar = await googlePage.getByRole('combobox', {name:'Search'});
    await searchBar.fill("PlayWright");    

    await expect(searchBar).toHaveValue('PlayWright');

});

