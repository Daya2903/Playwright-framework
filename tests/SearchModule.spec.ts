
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

const selectedSearch = "Jeans";
const product = products.find((item) => item.Search === selectedSearch);

if (!product) {
  throw new Error(`No product data found for search term: ${selectedSearch}`);
}

test.describe('Search module scenarios', () => {

  test(`Search for ${product.ProductName} and verify the result @Smoke @Regression @P1 @Search`, async ({
    DashBoardPage,
    HomePage,
    SearchPage,
  }) => {

    await test.step('Launch the browser and login to the application', async () => {
      await DashBoardPage.launch();
    });

    await test.step('Search for product', async () => {
      await HomePage.searchforProduct(product.Search);
      await HomePage.clickSearchBtn();
    });

    await test.step('Verify the required product is displayed in search results', async () => {
      await SearchPage.verifyProductSearchResult(product.ProductName);
    });

    await test.step('Verify the product price', async () => {
      const actualPrice = await SearchPage.getProductSearchResultPrice(
        product.ProductName
      );

      expect(actualPrice).toBe(Number(product.Price));
    });

  });
});
