const { test: base, expect } = require('@playwright/test');

const test = base.extend({

    wikiApi: async ({ request }, use) => {

        const api = {

            getSummary: async (title) => {

                const response = await request.get(
                    `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`
                );

                return response;

            }

        };

        await use(api);

    }

});

module.exports = { test, expect };