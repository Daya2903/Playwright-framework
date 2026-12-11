import {test,expect, Page, Locator} from "@playwright/test"
import { Actions } from "@utils/Actions";

export class ShoppingCartPage{
private readonly page:Page
private readonly allProductName:Locator;
private readonly actions:Actions

constructor(page:Page){
this.page=page;
this.actions=new Actions(page);
this.allProductName=this.page.locator('.product-name')
}
async verifyAllProductNames(productName:string){
await this.actions.verifyProductInList(this.allProductName,productName)
}
}
