import { Page, Locator } from "@playwright/test";
import { Actions } from "@utils/Actions";

export class SearchPage {
  private readonly page: Page;
  // private readonly smartPhoneLink: Locator;
  // private readonly laptopLink: Locator;
  // private readonly jeansLink: Locator;
  private readonly actions: Actions;

  constructor(page: Page) {
    this.page = page;
    this.actions = new Actions(page);
    // this.smartPhoneLink = this.page.getByRole("link", { name: "Smartphone", exact: true }).first();
    // this.laptopLink = this.page.getByRole("link", { name: "Laptop" }).first();
    // this.jeansLink = this.page.getByRole("link", { name: "Jeans" }).first();
  }
  /**It is a generic methodfor clicking on a product in search page
   * It will search for the element based on the product name that is passed
   */
  async clickProduct(productName:string){
    await this.page.getByRole('link',{name:productName}).first().click();
  }

  // async clickSmartPhoneLink() {
  //   await this.actions.clickOnElement(this.smartPhoneLink);
  // }

  // async clickJeansLink() {
  //   await this.actions.clickOnElement(this.jeansLink);
  // }

  // async clickLaptopLink() {
  //   await this.actions.clickOnElement(this.laptopLink);
  // }

  /** Verifies that the named product appears in the search results. */
  async verifyProductSearchResult(productName: string) {
    const productLink = this.page.locator(
      `//div[contains(@class,'product-item')]//h2[contains(@class,'product-title')]/a[normalize-space(text())='${productName}']`
    );
    await this.actions.elementVisible(productLink);
  }

  /** Reads the named product's displayed price from its search result. */
  async getProductSearchResultPrice(productName: string): Promise<number> {
    const price = this.page.locator(
      `//div[contains(@class,'product-item')][.//h2[contains(@class,'product-title')]/a[normalize-space(text())='${productName}']]//span[contains(@class,'price') and contains(@class,'actual-price')]`
    );
    return this.actions.captureNumberFromText(price);
  }
}