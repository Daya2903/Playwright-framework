import { test, expect } from "@fixtures/pagefixtures";
import { getCsvData } from "@utils/DataReader";

type ProductData = {
  Search: string;
  ProductName: string;
  Price: string;
};

const products = getCsvData<ProductData[]>(
  "./test-data/product-data.csv"
);

const selectedSearch = "jeans";
const product = products.find((item) => item.Search === selectedSearch);

if (!product) {
  throw new Error(`No product data found for search term: ${selectedSearch}`);
}
test.describe('Search module scenarios',()=>{
test(`Search for ${product.ProductName} and verify the result @Smoke @Regression @P1 @Search`, async ({
  DashBoardPage,
  HomePage,
  SearchPage,
}) => {
  await DashBoardPage.launch();
  await HomePage.searchforProduct(product.Search);
  await HomePage.clickSearchBtn();

  await SearchPage.verifyProductSearchResult(product.ProductName);

  const actualPrice = await SearchPage.getProductSearchResultPrice(
    product.ProductName
  );

  expect(actualPrice).toBe(Number(product.Price));
});
})