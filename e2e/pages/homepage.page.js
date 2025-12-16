import { Urls } from '../../urls';

export class Homepage {
    constructor(page) {
        this.page = page;
    }

    async goto() {
        await this.page.goto(Urls.homepage);
        await this.page.waitForTimeout(3000);
    }
}

