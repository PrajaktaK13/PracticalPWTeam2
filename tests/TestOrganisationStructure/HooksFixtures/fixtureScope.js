/*
What is Fixture Scope?
Fixture scope defines how long a fixture instance remains alive and when it is created and destroyed.

Playwright has two important fixture scopes:
1. Test scope – Fixture is created separately for every test.
2. Worker scope – Fixture is created once per worker and shared by tests running in that worker.
Think of it like this:
- Test scope = Every customer gets a freshly prepared room.
- Worker scope = One shared resource is prepared for all customers handled by the same team.

*/

// 2. Test-scoped fixture
//   This is the default scope of a custom fixture.

// const { test: base } = require('@playwright/test');

// const test = base.extend({

//     testerName: async ({}, use) => {

//         console.log('Fixture setup');

//         await use('Prajakta');

//         console.log('Fixture teardown');

//     }

// });

// module.exports = { test };


/*
2. Worker-scoped fixture:

A worker is a separate process that executes Playwright tests.

A worker-scoped fixture is created once per worker, and tests running in that worker can share it.

For example, suppose you have 6 tests and 2 workers:

Worker 0
Fixture setup — once
Test 1
Test 2
Test 3

Fixture teardown — once

Worker 1
Fixture setup — once
Test 4
Test 5
Test 6

Fixture teardown — once

Illustrative distribution; Playwright decides which tests run in each worker.

How do we create a worker-scoped fixture?

We use scope: 'worker' in base.extend().
*/


const { test: base } = require('@playwright/test');

const test = base.extend({

    workerInfo: [async ({}, use) => {

        console.log('Worker fixture setup');

        await use('Shared Worker Resource');

        console.log('Worker fixture teardown');

    }, { scope: 'worker' }]

});

module.exports = { test };