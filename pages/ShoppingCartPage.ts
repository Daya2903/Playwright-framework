import { Page, Locator } from "@playwright/test";
import { Actions } from "@utils/Actions";

export class ShoppingCartPage {
  private readonly page: Page;
  private readonly allProductName: Locator;
  private readonly removeCheckbox: Locator;
  private readonly updateCartBtn: Locator;
  private readonly emptyCartMsg: Locator;
  private readonly cartItemRows: Locator;
  private readonly actions: Actions;

  constructor(page: Page) {
    this.page = page;
    this.actions = new Actions(page);
    this.allProductName = this.page.locator(".product-name");
    this.removeCheckbox = this.page.locator("//input[@name='removefromcart']");
    this.updateCartBtn = this.page.getByRole("button", {
      name: "Update shopping cart",
    });
    this.emptyCartMsg = this.page.getByText("Your Shopping Cart is empty!", {
      exact: true,
    });
    this.cartItemRows = this.page.locator(
      "//tr[contains(@class,'cart-item-row')]"
    );
  }

  async verifyAllProductNames(productName: string) {
    await this.actions.verifyProductInList(this.allProductName, productName);
  }

  /**
   * Finds the cart row for a product by its exact name.
   * This avoids relying on the product's position in the cart.
   */
private getProductRow(productName: string): Locator {
  return this.page.locator(
    `xpath=//tr[contains(@class,'cart-item-row')][.//a[@class='product-name' and normalize-space(text())='${productName}']]`
  );
}

  /** Sets the quantity for the named product in the shopping cart. */
  async updateProductQuantity(productName: string, quantity: number) {
    const quantityTextbox = this.getProductRow(productName).locator(
      "xpath=.//span[text()='Qty.:']/following-sibling::input"
    );
    await this.actions.enterText(quantityTextbox, String(quantity));
  }

  /** Returns the unit price for the named product. */
  async getProductUnitPrice(productName: string): Promise<number> {
    const price = this.getProductRow(productName).locator(
      "xpath=.//span[text()='Price:']/following-sibling::span"
    );
    return this.actions.captureNumberFromText(price);
  }

  /** Returns the line total for the named product. */
  async getProductTotal(productName: string): Promise<number> {
    const total = this.getProductRow(productName).locator(
      "xpath=.//span[text()='Total:']/following-sibling::span"
    );
    return this.actions.captureNumberFromText(total);
  }

  // Select all products for removal from cart.
  async selectAllProductsForRemoval() {
    const count = await this.removeCheckbox.count();
    console.log(count);

    for (let i = 0; i < count; i++) {
      await this.removeCheckbox.nth(i).check();
    }
  }

  // Click the Update Shopping Cart button.
  async clickUpdateCart() {
    await this.actions.clickOnElement(this.updateCartBtn);
  }

  // Verify that the shopping cart is empty.
  async verifyEmptyCart() {
    await this.actions.verifyText(
      this.emptyCartMsg,
      "Your Shopping Cart is empty!"
    );
  }
}