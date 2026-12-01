class ArticleHeader {

    constructor(page) {
        this.page = page;

        this.heading = page.locator('#firstHeading');
    }

    async getHeading() {
        return await this.heading.textContent();
    }

    async verifyHeading(expectedTitle) {
        await this.heading.waitFor({ state: 'visible' });

        return await this.heading.textContent() === expectedTitle;
    }

}

module.exports = { ArticleHeader };