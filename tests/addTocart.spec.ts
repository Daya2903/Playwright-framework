import {test,expect} from '@fixtures/pagefixtures'
import { getCsvData, getJsonData } from '@utils/DataReader';

type productData={search:string,ProductName:string}
const data=getJsonData<productData>('./test-data/product-data.json');
const csvData=getCsvData<productData[]>('./test-data/product-data.csv')

for (const details of csvData) {
test(`search for ${details.search}`, async ({ page,DashBoardPage,LoginPage,HomePage,SearchPage,DescriptionPage,ShoppingCartPage }) => {
await DashBoardPage.launch();
DashBoardPage.clickLogin();
await LoginPage.login();
await HomePage.searchforProduct(details.search);
await HomePage.clickSearchBtn();
if(details.search=='Laptop'){
    await SearchPage.clickLaptopLink()
}else if(details.search=='Smartphone'){
await SearchPage.clickSmartPhoneLink();
}else if(details.search=='Jeans'){
await SearchPage.clickJeansLink()
}

await DescriptionPage.addToCart();
const message=await DescriptionPage.getSuccessMsg()
console.log(message);

await DescriptionPage.clickShoppingCart();
await ShoppingCartPage.verifyAllProductNames(details.ProductName)
console.log(details.ProductName);


});}
