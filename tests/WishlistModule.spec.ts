
import { test } from "@fixtures/pagefixtures";

const productName = "Smartphone";

test.describe('Wishlist Module scenarios', () => {

  test.describe.configure({ mode: 'serial' });

  test.beforeEach(async ({ DashBoardPage, LoginPage }) => {
    //It will get executed before each test method in the file

    await test.step('Launch the browser and login to the application', async () => {
      await DashBoardPage.launch();
      await DashBoardPage.clickLogin();
      await LoginPage.login();
    });
  });

  test.afterEach(async ({ HomePage }) => {
    //It will get executed after each test method in the file

    await test.step('Logout from the application', async () => {
      await HomePage.clickLogoutLink();
    });
  });

  test("Add smartphone to wishlist and verify it @Smoke @Wishlist", { tag: '@P1' }, async ({
    HomePage,
    SearchPage,
    DescriptionPage,
    WishlistPage,
  }) => {

    await test.step('Search for product', async () => {
      await HomePage.searchforProduct("smartphone");
      await HomePage.clickSearchBtn();
    });

    await test.step('Click on the required product', async () => {
      await SearchPage.clickProduct('Smartphone');
    });

    await test.step('Add the product to wishlist', async () => {
      await DescriptionPage.addToWishlist();
    });

    await test.step('Navigate to wishlist page', async () => {
      await DescriptionPage.clickWishlistLink();
    });

    await test.step('Verify product is present in the wishlist', async () => {
      await WishlistPage.verifyProductInWishlist(productName);
    });

  });

  test("Move smartphone from wishlist to shopping cart", { tag: ['@Regression', '@Wishlist', '@P2'] }, async ({
    HomePage,
    SearchPage,
    DescriptionPage,
    WishlistPage,
    ShoppingCartPage,
  }) => {

    // Set up the wishlist item so this test can run independently.

    await test.step('Search for product', async () => {
      await HomePage.searchforProduct("smartphone");
      await HomePage.clickSearchBtn();
    });

    await test.step('Click on the required product', async () => {
      await SearchPage.clickProduct('Smartphone');
    });

    await test.step('Add the product to wishlist', async () => {
      await DescriptionPage.addToWishlist();
    });

    await test.step('Navigate to wishlist page', async () => {
      await DescriptionPage.clickWishlistLink();
    });

    await test.step('Verify product is present in the wishlist', async () => {
      await WishlistPage.verifyProductInWishlist(productName);
    });

    await test.step('Move product from wishlist to shopping cart', async () => {
      await WishlistPage.moveProductToCart(productName);
    });

    await test.step('Verify product is present in the cart', async () => {
      await ShoppingCartPage.verifyAllProductNames(productName);
    });

  });

});
