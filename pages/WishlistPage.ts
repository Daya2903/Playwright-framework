import { Page, Locator } from "@playwright/test";
import { Actions } from "@utils/Actions";

export class WishlistPage {
  private readonly page: Page;
  private readonly wishlistRows: Locator;
  private readonly addToCartButton: Locator;
  private readonly actions: Actions;

  constructor(page: Page) {
    this.page = page;
    this.actions = new Actions(page);
    this.wishlistRows = this.page.locator(
      "//tr[contains(@class,'cart-item-row')]"
    );
    this.addToCartButton = this.page.locator(
      "//input[@name='addtocartbutton' and @value='Add to cart']"
    );
  }

  /** Finds a wishlist row by the exact visible product name. */
  private getProductRow(productName: string): Locator {
    return this.wishlistRows.filter({
      has: this.page.locator(
        `xpath=.//a[normalize-space(text())='${productName}']`
      ),
    });
  }

  /** Verifies that the named product appears in the wishlist. */
  async verifyProductInWishlist(productName: string) {
    const productLink = this.getProductRow(productName).locator(
      `xpath=.//a[normalize-space(text())='${productName}']`
    );
    await this.actions.elementVisible(productLink);
  }

  /** Selects the named wishlist product and moves it to the cart. */
  async moveProductToCart(productName: string) {
    const addToCartCheckbox = this.getProductRow(productName).locator(
      "xpath=.//input[@name='addtocart']"
    );

    await this.actions.selectCheckbox(addToCartCheckbox);
    await this.actions.clickOnElement(this.addToCartButton);
  }
}