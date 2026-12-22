import { test, expect } from '@fixtures/pagefixtures';
import { ENV } from '@config/envconfig';
import { getJsonData } from '@utils/DataReader';
import { expectStatus, readData, validateSchema } from '@utils/ApiHelper';
import loginDataSchema from '../../schemas/loginData.schema.json';

type InvalidLogin = {
  name: string;
  email: string;
  password: string;
  expectedStatus: number;
};

const invalidLogins = getJsonData<InvalidLogin>('./test-data/invalidLoginApi.json');

test.describe('Shoppers Stack authentication API', () => {
  for (const invalidLogin of invalidLogins) {
    test(`${invalidLogin.name} is rejected @api`, async ({ request }) => {
      await test.step(`Attempt login with ${invalidLogin.name}`, async () => {
        const email = invalidLogin.email === 'SHOPPERS_EMAIL_PLACEHOLDER'
          ? ENV.apiEmail
          : invalidLogin.email;
        const response = await request.post('users/login', {
          data: {
            email,
            password: invalidLogin.password,
            role: 'SHOPPER',
          },
        });

        console.log(`${invalidLogin.name} status: ${response.status()}`);
        const text = await response.text();
        console.log(`${invalidLogin.name} body: ${text}`);
        let body: Record<string, unknown> = {};
        try {
          body = JSON.parse(text);
        } catch {
          body = {};
        }

        expectStatus(response, invalidLogin.expectedStatus);
        expect((body.data as Record<string, unknown> | undefined)?.jwtToken).toBeUndefined();
      });
    });
  }

  test('valid login data passes loginData.schema.json @api', async ({ ShopperApi }) => {
    await test.step('Login and validate the response data', async () => {
      const response = await ShopperApi.login();
      console.log(`valid login status: ${response.status()}`);
      console.log(`valid login body: ${await response.text()}`);
      expectStatus(response, 200);

      const data = await readData(response);
      expect(validateSchema(data, loginDataSchema)).toBe(true);
    });
  });
});
