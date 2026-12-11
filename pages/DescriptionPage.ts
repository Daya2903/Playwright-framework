import { th } from '@faker-js/faker';
import {test,expect, Page, Locator} from '@playwright/test'
import { Actions } from '@utils/Actions';

export class DescriptionPage{
private readonly page:Page;
private readonly productName:Locator;
private readonly addToCartBtn:Locator;
private readonly successMsg:Locator;
private readonly shoppingCartLink:Locator;
private readonly actions:Actions;
constructor(page:Page){
    this.actions=new Actions(page);
    this.page=page;
    this.productName=this.page.locator('.product-name')
this.addToCartBtn=this.page.locator("//input[@value='Add to cart']").first()
this.successMsg=this.page.locator('.content')
this.shoppingCartLink=this.page.getByRole('link', { name: 'Shopping cart' }).first()
}
async getProductName(){
   return await this.actions.getText(this.productName)
}
async addToCart(){
this.actions.clickOnElement(this.addToCartBtn)
// await this.addToCartBtn.click()
}
async getSuccessMsg(){
await this.actions.verifyText(this.successMsg,'added')
return this.actions.getText(this.successMsg)

// return await this.successMsg.innerText()
}
async clickShoppingCart(){
await this.actions.elementVisible(this.shoppingCartLink);
await this.actions.clickOnElement(this.shoppingCartLink)
// await this.shoppingCartLink.click()
}
}