import {test,expect} from '@fixtures/pagefixtures'
import { getCsvData, getJsonData } from '@utils/DataReader';

type productData={Search:string,ProductName:string}
// const data=getJsonData<productData>('./test-data/product-data.json');
const csvData=getCsvData<productData[]>('./test-data/product-data.csv')
//Implement the below method as well
for (const details of csvData) {
test(`add ${details.Search} to cart`, async ({ page,DashBoardPage,LoginPage,HomePage,SearchPage,DescriptionPage,ShoppingCartPage }) => {
await DashBoardPage.launch();
await DashBoardPage.clickLogin();
await LoginPage.login();
await HomePage.searchforProduct(details.Search);
await HomePage.clickSearchBtn();
if(details.Search=='Laptop'){
    await SearchPage.clickLaptopLink()
}else if(details.Search=='Smartphone'){
await SearchPage.clickSmartPhoneLink();
}else if(details.Search=='Jeans'){
await SearchPage.clickJeansLink()
}

await DescriptionPage.addToCart();
const message=await DescriptionPage.getSuccessMsg()
console.log(message);

await DescriptionPage.clickShoppingCart();
await ShoppingCartPage.verifyAllProductNames(details.ProductName)
console.log(details.ProductName);


});}
// Remove all products from cart and verify the cart is empty.
test('remove all products from cart', async ({DashBoardPage,LoginPage,DescriptionPage,ShoppingCartPage}) => {
    await DashBoardPage.launch();
    await DashBoardPage.clickLogin();
    await LoginPage.login();
    await DescriptionPage.clickShoppingCart();
    await ShoppingCartPage.selectAllProductsForRemoval();
    await ShoppingCartPage.clickUpdateCart();
    await ShoppingCartPage.verifyEmptyCart();
});