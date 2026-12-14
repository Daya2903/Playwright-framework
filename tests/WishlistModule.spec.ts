import { test } from "@fixtures/pagefixtures";

const productName = "Smartphone";
test.describe('Wishlist Module scenarios',()=>{
test.describe.configure({mode:'serial'})
test.beforeEach(async({DashBoardPage,LoginPage})=>{
//It will get executed before each test method in the file
await test.step('Launch the browser and login to the application',async()=>{
await DashBoardPage.launch();
await DashBoardPage.clickLogin();
await LoginPage.login();
})
})
test.afterEach(async({HomePage})=>{
//It will get executed after each test method in the file
await test.step('Logout from the application',async()=>{
await HomePage.clickLogoutLink();
})
})
test("Add smartphone to wishlist and verify it @Smoke @Wishlist",{tag:'@P1'} , async ({HomePage,SearchPage,DescriptionPage,WishlistPage,
}) => {

  await HomePage.searchforProduct("smartphone");
  await HomePage.clickSearchBtn();
  await SearchPage.clickSmartPhoneLink();

  await DescriptionPage.addToWishlist();
  await DescriptionPage.clickWishlistLink();

  await WishlistPage.verifyProductInWishlist(productName);
});

test("Move smartphone from wishlist to shopping cart",{tag:['@Regression','@Wishlist','@P2']}, async ({HomePage,SearchPage,DescriptionPage,WishlistPage,ShoppingCartPage,}) => {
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