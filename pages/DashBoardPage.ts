import {test,expect, Page, Locator} from '@playwright/test'
import {Actions} from '@utils/Actions'
/**
 * It is the welcome page that will be displayed after launching the URL
 * It contains navigation links for Registration Page, Login Page etc
 */
export class DashBoardPage{
private readonly page:Page;
private readonly loginLink:Locator;
private readonly registerLink:Locator;
private readonly actions:Actions;

constructor(page:Page){
    this.page=page;
    this.actions=new Actions(page);
    this.loginLink=this.page.getByRole('link', { name: 'Log in' });
    this.registerLink=this.page.getByRole('link', { name: 'Register' });
}
async launch(){
await this.page.goto('/');
}
async clickLogin(){
 await this.actions.clickOnElement(this.loginLink);
}
async clickRegister(){
await this.actions.clickOnElement(this.registerLink);
}
}