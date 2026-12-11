import {Page, test} from '@playwright/test'
export class RegistrationPage{
    private readonly page:Page;
    constructor(page:Page){
        this.page=page;
    }
}