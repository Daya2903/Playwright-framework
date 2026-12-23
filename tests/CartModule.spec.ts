import {test,expect} from '@fixtures/pagefixtures'
import { getCsvData, getJsonData } from '@utils/DataReader';

type productData={Search:string,ProductName:string}
// const data=getJsonData<productData>('./test-data/product-data.json');
const csvData=getCsvData<productData[]>('./test-data/product-data.csv')
//Implement the below method as well
test.describe('Cart Module scenarios',()=>{
test.beforeEach(async({DashBoardPage,LoginPage})=>{//It will get executed before each test method in the file

await test.step('Launch the browser and login to the application',async()=>{
await DashBoardPage.launch();
await DashBoardPage.clickLogin();
await LoginPage.login();
})})

test.afterEach(async({HomePage})=>{
await test.step('Logout from the application',async()=>{
await HomePage.clickLogoutLink();
})})

test.describe.configure({mode:'serial'})
for (const details of csvData) {
test(`add ${details.Search} to cart @Smoke @Cart @P1`, async ({ page,DashBoardPage,LoginPage,HomePage,SearchPage,DescriptionPage,ShoppingCartPage }) => {

await test.step('Search for product',async()=>{
await HomePage.searchforProduct(details.Search);
await HomePage.clickSearchBtn();})

await test.step('Click on the required product',async()=>{
SearchPage.clickProduct(details.Search);
// if(details.Search=='Laptop'){
//     await SearchPage.clickLaptopLink()
// }else if(details.Search=='Smartphone'){
// await SearchPage.clickSmartPhoneLink();
// }else if(details.Search=='Jeans'){
// await SearchPage.clickJeansLink()
// }
})

await test.step('Add the product to cart, verify the success message',async()=>{
await DescriptionPage.addToCart();
// const message=await DescriptionPage.getSuccessMsg()
// expect(message).toContain('product has been added')
})

await test.step('Navigate to shopping cart page',async()=>{
await DescriptionPage.clickShoppingCart();})

await test.step('Verify product is present in the cart',async()=>{
await ShoppingCartPage.verifyAllProductNames(details.ProductName)
})
});}


test("Update laptop quantity and verify the cart total @Regression @Cart @P2", async ({HomePage,SearchPage,DescriptionPage,ShoppingCartPage,}) => {
    
  const searchTerm = "laptop";
  const productName = "14.1-inch Laptop";
  const quantity = 3;
  await test.step('Search for the product',async()=>{
  await HomePage.searchforProduct(searchTerm);
  await HomePage.clickSearchBtn();})

  await test.step('Click on the product',async()=>{
  await SearchPage.clickProduct('Laptop');
})

  await test.step('Add to cart and navigate to cart page',async()=>{
  await DescriptionPage.addToCart();
  await DescriptionPage.clickShoppingCart();})

  await test.step('Change the quantity of the product',async()=>{
  await ShoppingCartPage.updateProductQuantity(productName, quantity);
  await ShoppingCartPage.clickUpdateCart();  })

  await test.step('Verify the total amount after update',async()=>{
  const unitPrice = await ShoppingCartPage.getProductUnitPrice(productName);
  const total = await ShoppingCartPage.getProductTotal(productName);
  expect(total).toBe(unitPrice * quantity);
})
});
// Remove all products from cart and verify the cart is empty.
test('remove all products from cart @Regression @Cart @p3', async ({DescriptionPage,ShoppingCartPage}) => {
    await test.step('Navigate to Shopping cart page',async()=>{
    await DescriptionPage.clickShoppingCart();})

    await test.step('Remove all the products from the cart',async()=>{
    await ShoppingCartPage.selectAllProductsForRemoval();})
    
    await test.step('Update cart and verify empty cart message',async()=>{
    await ShoppingCartPage.clickUpdateCart();
    await ShoppingCartPage.verifyEmptyCart();})
});
})