import { test, expect } from '@fixtures/pagefixtures';
import { ENV } from '@config/envconfig';
import { randomProfileUpdate } from '@utils/FakerData';
import { expectStatus, readData } from '@utils/ApiHelper';

test.describe('Shoppers Stack profile API', () => {
  test('get profile and verify the configured email @api', async ({ ShopperApi }) => {
    await test.step('Get shopper profile', async () => {
      const response = await ShopperApi.getProfile();
      expectStatus(response, 200);

      const data = await readData(response);
      expect(data).toMatchObject({ email: ENV.apiEmail });
    });
  });

  test('profile is rejected without a token @api', async ({ request, ShopperApi }) => {
    await test.step('Login to obtain the shopper ID', async () => {
      const loginResponse = await ShopperApi.login();
      expectStatus(loginResponse, 200);
      const loginData = await readData(loginResponse) as { userId: number };

      const response = await request.get(`shoppers/${loginData.userId}`);
      const body = await response.text();
      console.log(`no-token status: ${response.status()}`);
      console.log(`no-token body: ${body}`);
      expect([401, 403]).toContain(response.status());
    });
  });

  test('profile is rejected with a wrong token @api', async ({ request, ShopperApi }) => {
    await test.step('Login to obtain the shopper ID', async () => {
      const loginResponse = await ShopperApi.login();
      expectStatus(loginResponse, 200);
      const loginData = await readData(loginResponse) as { userId: number };

      const response = await request.get(`shoppers/${loginData.userId}`, {
        headers: { Authorization: 'Bearer definitely-invalid-token' },
      });
      const body = await response.text();
      console.log(`wrong-token status: ${response.status()}`);
      console.log(`wrong-token body: ${body}`);
      expect([401, 403]).toContain(response.status());
    });
  });

  test('PATCH profile and verify the change @api', async ({ ShopperApi }) => {
    let update: Record<string, unknown>;
    await test.step('Generate and PATCH a Swagger-valid profile update', async () => {
      update = randomProfileUpdate();
      const patchResponse = await ShopperApi.updateProfile(update);
      const patchBody = await patchResponse.text();
      console.log(`profile PATCH status: ${patchResponse.status()}`);
      console.log(`profile PATCH body: ${patchBody}`);
      expectStatus(patchResponse, 200);
    });

    await test.step('GET profile and verify changed fields', async () => {
      const getResponse = await ShopperApi.getProfile();
      expectStatus(getResponse, 200);
      const data = await readData(getResponse) as Record<string, unknown>;
      for (const field of ['city', 'country', 'firstName', 'lastName', 'state'] as const) {
        expect(data[field]).toBe(update[field]);
      }
    });
  });
});
