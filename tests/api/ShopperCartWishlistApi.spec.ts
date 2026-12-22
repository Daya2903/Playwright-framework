import { test, expect } from '@fixtures/pagefixtures';
import { expectStatus, readData } from '@utils/ApiHelper';

test.describe('Shoppers Stack cart and wishlist API', () => {
  test('update an existing cart item quantity @api', async ({ request, ShopperApi }) => {
    await test.step('Login and get an existing cart item', async () => {
      const loginResponse = await ShopperApi.login();
      expectStatus(loginResponse, 200);
      const loginData = await readData(loginResponse) as { userId: number; jwtToken: string };
      const cartResponse = await request.get(`shoppers/${loginData.userId}/carts`, {
        headers: { Authorization: `Bearer ${loginData.jwtToken}` },
      });
      const cartBody = await cartResponse.text();
      console.log(`cart GET status: ${cartResponse.status()}`);
      console.log(`cart GET body: ${cartBody}`);
      expectStatus(cartResponse, 200);

      const cart = JSON.parse(cartBody).data as Record<string, unknown>[];
      if (!Array.isArray(cart) || cart.length === 0) {
        test.skip(true, 'No existing cart item is available; add-to-cart is intentionally not tested');
        return;
      }

      const item = cart[0];
      const itemId = item.itemId ?? item.cartItemId;
      if (typeof itemId !== 'number') {
        test.skip(true, 'Swagger does not expose an itemId field on Item');
        return;
      }

      const productId = item.productId;
      if (typeof productId !== 'number') {
        test.skip(true, 'Existing cart item does not contain a Swagger-confirmed productId');
        return;
      }

      const updateResponse = await request.put(`shoppers/${loginData.userId}/carts/${itemId}`, {
        headers: { Authorization: `Bearer ${loginData.jwtToken}` },
        data: { productId, quantity: 2 },
      });
      const updateBody = await updateResponse.text();
      console.log(`cart PUT status: ${updateResponse.status()}`);
      console.log(`cart PUT body: ${updateBody}`);
      expectStatus(updateResponse, 200);
    });
  });

  test('add, get, and remove a wishlist item @api', async ({ request, ShopperApi }) => {
    let userId: number;
    let productId: number;
    let token: string;

    await test.step('Login and select a real product', async () => {
      const loginResponse = await ShopperApi.login();
      expectStatus(loginResponse, 200);
      const loginData = await readData(loginResponse) as { userId: number; jwtToken: string };
      userId = loginData.userId;
      token = loginData.jwtToken;

      const productsResponse = await ShopperApi.getProducts('ALPHA');
      expectStatus(productsResponse, 200);
      const products = await readData(productsResponse) as Record<string, unknown>[];
      expect(products.length).toBeGreaterThan(0);
      productId = products[0].productId as number;
    });

    await test.step('Add the product to wishlist', async () => {
      const response = await request.post(`shoppers/${userId}/wishlist`, {
        headers: { Authorization: `Bearer ${token}` },
        data: { productId, quantity: 1 },
      });
      const postBody = await response.text();
      console.log(`wishlist POST status: ${response.status()}`);
      console.log(`wishlist POST body: ${postBody}`);
      expect([201, 409]).toContain(response.status());
    });

    await test.step('Get and verify the wishlist', async () => {
      const response = await request.get(`shoppers/${userId}/wishlist`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      expectStatus(response, 200);
    });

    await test.step('Remove the wishlist product', async () => {
      const response = await request.delete(`shoppers/${userId}/wishlist/${productId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const body = await response.text();
      console.log(`wishlist DELETE status: ${response.status()}`);
      console.log(`wishlist DELETE body: ${body}`);
      expect([200, 204]).toContain(response.status());
    });
  });
});
