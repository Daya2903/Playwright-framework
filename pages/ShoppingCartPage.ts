import {test,expect, Page, Locator} from "@playwright/test"
import { Actions } from "@utils/Actions";

export class ShoppingCartPage{
private readonly page:Page
private readonly allProductName:Locator;
private readonly removeCheckbox: Locator;
private readonly updateCartBtn: Locator;
private readonly emptyCartMsg: Locator;
private readonly actions:Actions

constructor(page:Page){
this.page=page;
this.actions=new Actions(page);
this.allProductName=this.page.locator('.product-name')
this.removeCheckbox = this.page.locator("//input[@name='removefromcart']");
this.updateCartBtn = this.page.getByRole('button', { name: 'Update shopping cart' });
this.emptyCartMsg = this.page.getByText('Your Shopping Cart is empty!', { exact: true });
}
async verifyAllProductNames(productName:string){
await this.actions.verifyProductInList(this.allProductName,productName)
}

// Select all products for removal from cart
async selectAllProductsForRemoval() {
    const count = await this.removeCheckbox.count();
    console.log(count);
    
    for (let i = 0; i < count; i++) {
        await this.removeCheckbox.nth(i).check();
    }
}

// Click on Update Shopping Cart button
async clickUpdateCart() {
    await this.actions.clickOnElement(this.updateCartBtn);
}

// Verify shopping cart is empty
async verifyEmptyCart() {
    await this.actions.verifyText(this.emptyCartMsg,'Your Shopping Cart is empty!'
    );
}
}
