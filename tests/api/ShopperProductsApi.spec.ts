import fs from 'fs';
import { test, expect } from '@fixtures/pagefixtures';
import { getJsonData } from '@utils/DataReader';
import { expectStatus, readData, validateSchema } from '@utils/ApiHelper';
import productSchema from '../../schemas/product.schema.json';

type ApiProductId = {
  productId: number;
};

test.describe('Shoppers Stack products API', () => {
  test.describe.configure({ mode: 'serial' });

  test('list ALPHA products and store three real IDs @api', async ({ ShopperApi }) => {
    await test.step('Get ALPHA products', async () => {
      const response = await ShopperApi.getProducts('ALPHA');
      const text = await response.text();
      console.log(`ALPHA products status: ${response.status()}`);
      console.log(`ALPHA products body: ${text}`);
      expectStatus(response, 200);

      const data = JSON.parse(text).data;
      expect(Array.isArray(data)).toBe(true);
      const products = data as Record<string, unknown>[];
      expect(products.length).toBeGreaterThan(0);
      expect(validateSchema(products[0], productSchema)).toBe(true);

      const ids = products
        .map((product) => product.productId)
        .filter((id): id is number => typeof id === 'number')
        .slice(0, 3)
        .map((productId) => ({ productId }));

      expect(ids.length).toBe(3);
      fs.writeFileSync('./test-data/apiProducts.json', JSON.stringify(ids, null, 2));
    });
  });

  test('get products by IDs from test-data/apiProducts.json @api', async ({ ShopperApi }) => {
    const productIds = getJsonData<ApiProductId>('./test-data/apiProducts.json');
    expect(productIds.length).toBe(3);

    for (const { productId } of productIds) {
      await test.step(`Get product ${productId}`, async () => {
        const response = await ShopperApi.getProduct(productId);
        expectStatus(response, 200);

        const data = await readData(response);
        expect(validateSchema(data, productSchema)).toBe(true);
      });
    }
  });

  test('unknown product ID returns an error @api', async ({ ShopperApi }) => {
    await test.step('Request an unknown product ID', async () => {
      const response = await ShopperApi.getProduct(2147483647);
      const body = await response.text();
      console.log(`unknown product status: ${response.status()}`);
      console.log(`unknown product body: ${body}`);

      expect([400, 404]).toContain(response.status());
    });
  });
});
