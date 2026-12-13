import { Page, Locator } from "@playwright/test";
import { Actions } from "@utils/Actions";

export class DescriptionPage {
  private readonly page: Page;
  private readonly productName: Locator;
  private readonly addToCartBtn: Locator;
  private readonly successMsg: Locator;
  private readonly shoppingCartLink: Locator;
  private readonly addToWishlistBtn: Locator;
  private readonly wishlistLink: Locator;
  private readonly actions: Actions;

  constructor(page: Page) {
    this.page = page;
    this.actions = new Actions(page);

    this.productName = this.page.locator(".product-name");
    this.addToCartBtn = this.page
      .locator("//input[@value='Add to cart']")
      .first();
    this.successMsg = this.page.locator(".content");
    this.shoppingCartLink = this.page
      .getByRole("link", { name: "Shopping cart" })
      .first();

    // Confirmed from the Smartphone description page HTML.
    this.addToWishlistBtn = this.page.locator(
      "//input[@id='add-to-wishlist-button-43']"
    );

    // Confirmed wishlist link shown after adding the product.
    this.wishlistLink = this.page.locator(
      "//a[@href='/wishlist' and text()='wishlist']"
    );
  }

  async getProductName() {
    return this.actions.getText(this.productName);
  }

  async addToCart() {
    await this.actions.clickOnElement(this.addToCartBtn);
  }

  async getSuccessMsg() {
    await this.actions.verifyText(this.successMsg, "added");
    return this.actions.getText(this.successMsg);
  }

  async clickShoppingCart() {
    await this.actions.elementVisible(this.shoppingCartLink);
    await this.actions.clickOnElement(this.shoppingCartLink);
  }

  async addToWishlist() {
    await this.actions.clickOnElement(this.addToWishlistBtn);
  }

  async clickWishlistLink() {
    await this.actions.clickOnElement(this.wishlistLink);
  }
}