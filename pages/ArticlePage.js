const { ArticleHeader } = require('../components/ArticleHeader');

class ArticlePage {

    constructor(page) {

        this.page = page;

        this.header = new ArticleHeader(page);

    }

    async openArticle(title) {

        await this.page.goto(
            `/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}`
        );

    }

    async getArticleTitle() {

        return await this.header.getHeading();

    }

}

module.exports = { ArticlePage };