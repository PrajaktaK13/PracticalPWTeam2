const { expect } = require('@playwright/test');

expect.extend({

    async toBeReadyForUser(locator) {

        const isVisible = await locator.isVisible();
        const isEnabled = await locator.isEnabled();

        const pass = isVisible && isEnabled;

        return {
            pass,
            message: () =>
                `Expected element to be visible and enabled`
        };
    }

});