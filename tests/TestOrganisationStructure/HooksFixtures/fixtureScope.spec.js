const { test } = require('./fixtureScope');

// test('Test 1', async ({ testerName }) => {
//     console.log('Executing Test 1:', testerName);
// });

// test('Test 2', async ({ testerName }) => {
//     console.log('Executing Test 2:', testerName);
// });

// test('Test 3', async ({ testerName }) => {
//     console.log('Executing Test 3:', testerName);
// });



test('Test 4', async ({ workerInfo }) => {
    console.log('Executing Test 1:', workerInfo);
});

test('Test 5', async ({ workerInfo }) => {
    console.log('Executing Test 2:', workerInfo);
});

test('Test 6', async ({ workerInfo }) => {
    console.log('Executing Test 3:', workerInfo);
});

