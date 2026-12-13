import { test, expect } from "@fixtures/pagefixtures";

test("Update laptop quantity and verify the cart total", async ({DashBoardPage,LoginPage,HomePage,SearchPage,DescriptionPage,ShoppingCartPage,}) => {
    
  const searchTerm = "laptop";
  const productName = "14.1-inch Laptop";
  const quantity = 2;

  await DashBoardPage.launch();
  await DashBoardPage.clickLogin();
  await LoginPage.login();

  await HomePage.searchforProduct(searchTerm);
  await HomePage.clickSearchBtn();
  await SearchPage.clickLaptopLink();

  await DescriptionPage.addToCart();
  await DescriptionPage.clickShoppingCart();

  await ShoppingCartPage.updateProductQuantity(productName, quantity);
  await ShoppingCartPage.clickUpdateCart();

  const unitPrice = await ShoppingCartPage.getProductUnitPrice(productName);
  const total = await ShoppingCartPage.getProductTotal(productName);

  expect(total).toBe(unitPrice * quantity);
});