const { test, expect } = require('../fixtures/test-fixtures');

const { ArticlePage } = require('../pages/ArticlePage');

test.describe('Wikipedia UI and API Capstone', () => {

    let articlePage;

    // HOOK 1: Runs once before tests in this describe block

    test.beforeAll(async () => {

        console.log('Starting Wikipedia capstone tests');

    });

    // HOOK 2: Runs before every test

    test.beforeEach(async ({ page }) => {

        articlePage = new ArticlePage(page);

    });

    // TEST 1: UI testing using POM

    test('Verify Wikipedia article heading', async ({ page }) => {

        await articlePage.openArticle('India');

        const title = await articlePage.getArticleTitle();

        expect(title).toBe('India');

        console.log('UI title:', title);

    });

    // TEST 2: API testing using custom fixture

    test('Verify Wikipedia API response', async ({ wikiApi }) => {

        const response = await wikiApi.getSummary('India');

        expect(response.status()).toBe(200);

        const body = await response.json();

        expect(body.title).toBe('India');

        expect(body.extract).toBeTruthy();

        console.log('API title:', body.title);

    });

    // TEST 3: UI + API integration

    test('Compare Wikipedia UI and API title', async ({ page, wikiApi }) => {

        await articlePage.openArticle('India');

        const uiTitle = await articlePage.getArticleTitle();

        const response = await wikiApi.getSummary('India');

        expect(response.status()).toBe(200);

        const apiBody = await response.json();

        expect(uiTitle).toBe(apiBody.title);

        console.log('UI title:', uiTitle);

        console.log('API title:', apiBody.title);

        console.log('UI and API titles match');

    });

    // TEST 4: Network mocking

    test('Mock Wikipedia API response', async ({ page }) => {

        await page.route(
            '**/api/rest_v1/page/summary/India',
            async (route) => {

                await route.fulfill({

                    status: 200,

                    contentType: 'application/json',

                    body: JSON.stringify({

                        title: 'Mocked India',

                        extract: 'This is a mocked Wikipedia response.'

                    })

                });

            }
        );

        await page.goto('https://en.wikipedia.org/wiki/India');

        const mockedData = await page.evaluate(async () => {

            const response = await fetch(
                '/api/rest_v1/page/summary/India'
            );

            return await response.json();

        });

        expect(mockedData.title).toBe('Mocked India');

        expect(mockedData.extract).toContain('mocked');

        console.log('Mocked API title:', mockedData.title);

    });

    // HOOK 3: Runs after every test

    test.afterEach(async ({}, testInfo) => {

        console.log('Test:', testInfo.title);

        console.log('Status:', testInfo.status);

    });

    // HOOK 4: Runs once after tests in this describe block

    test.afterAll(async () => {

        console.log('Wikipedia capstone tests completed');

    });

});