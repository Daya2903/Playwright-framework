import { test } from "@fixtures/pagefixtures";

const productName = "Smartphone";
test.describe('Wishlist scenarios',()=>{
  test.beforeEach(async({DashBoardPage,LoginPage})=>{
    await DashBoardPage.launch()
    await DashBoardPage.clickLogin()
    await LoginPage.login()
  })
  test.describe.configure({mode:'serial'})
test("Add smartphone to wishlist and verify it @Wishlist @Smoke", async ({
  DashBoardPage,
  LoginPage,
  HomePage,
  SearchPage,
  DescriptionPage,
  WishlistPage,
}) => {

  await HomePage.searchforProduct("smartphone");
  await HomePage.clickSearchBtn();
  await SearchPage.clickSmartPhoneLink();

  await DescriptionPage.addToWishlist();
  await DescriptionPage.clickWishlistLink();

  await WishlistPage.verifyProductInWishlist(productName);
});

test("Move smartphone from wishlist to shopping cart @Wishlist @Regression", async ({
  DashBoardPage,
  LoginPage,
  HomePage,
  SearchPage,
  DescriptionPage,
  WishlistPage,
  ShoppingCartPage,
}) => {
  // Set up the wishlist item so this test can run independently.

  await HomePage.searchforProduct("smartphone");
  await HomePage.clickSearchBtn();
  await SearchPage.clickSmartPhoneLink();

  await DescriptionPage.addToWishlist();
  await DescriptionPage.clickWishlistLink();

  await WishlistPage.verifyProductInWishlist(productName);
  await WishlistPage.moveProductToCart(productName);
  await ShoppingCartPage.verifyAllProductNames(productName);
});
})