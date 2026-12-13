import { test } from "@fixtures/pagefixtures";

const productName = "Smartphone";

test("Add smartphone to wishlist and verify it", async ({
  DashBoardPage,
  LoginPage,
  HomePage,
  SearchPage,
  DescriptionPage,
  WishlistPage,
}) => {
  await DashBoardPage.launch();
  await DashBoardPage.clickLogin();
  await LoginPage.login();

  await HomePage.searchforProduct("smartphone");
  await HomePage.clickSearchBtn();
  await SearchPage.clickSmartPhoneLink();

  await DescriptionPage.addToWishlist();
  await DescriptionPage.clickWishlistLink();

  await WishlistPage.verifyProductInWishlist(productName);
});

test("Move smartphone from wishlist to shopping cart", async ({
  DashBoardPage,
  LoginPage,
  HomePage,
  SearchPage,
  DescriptionPage,
  WishlistPage,
  ShoppingCartPage,
}) => {
  // Set up the wishlist item so this test can run independently.
  await DashBoardPage.launch();
  await DashBoardPage.clickLogin();
  await LoginPage.login();

  await HomePage.searchforProduct("smartphone");
  await HomePage.clickSearchBtn();
  await SearchPage.clickSmartPhoneLink();

  await DescriptionPage.addToWishlist();
  await DescriptionPage.clickWishlistLink();

  await WishlistPage.verifyProductInWishlist(productName);
  await WishlistPage.moveProductToCart(productName);
  await ShoppingCartPage.verifyAllProductNames(productName);
});