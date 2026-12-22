import { test, expect } from '@fixtures/pagefixtures';
import { randomAddress } from '@utils/FakerData';
import { expectStatus, readData, validateSchema } from '@utils/ApiHelper';
import addressSchema from '../../schemas/address.schema.json';

test.describe.serial('Shoppers Stack address API', () => {
  let addressId: number | undefined;
  let addressName: string;
  let updatedAddressName: string;

  test('add, get, update, and delete an address @api', async ({ ShopperApi }) => {
    const address = randomAddress();
    addressName = String(address.name);

    await test.step('Add a Faker address', async () => {
      const response = await ShopperApi.addAddress(address);
      expectStatus(response, 201);
      const data = await readData(response) as Record<string, unknown>;
      expect(validateSchema(data, addressSchema)).toBe(true);
      addressId = data.addressId as number;
      expect(addressId).toBeDefined();
    });

    await test.step('Get addresses and verify the added address', async () => {
      const response = await ShopperApi.getAddresses();
      expectStatus(response, 200);
      const data = await readData(response) as Record<string, unknown>[];
      expect(data.some((item) => item.addressId === addressId)).toBe(true);
    });

    await test.step('Update the address', async () => {
      expect(addressId).toBeDefined();
      const updated = randomAddress();
      updatedAddressName = String(updated.name);
      const response = await ShopperApi.updateAddress(addressId!, updated);
      expectStatus(response, 200);
    });

    await test.step('Verify the updated address', async () => {
      const response = await ShopperApi.getAddresses();
      expectStatus(response, 200);
      const data = await readData(response) as Record<string, unknown>[];
      expect(data.some((item) => item.addressId === addressId && item.name === updatedAddressName)).toBe(true);
    });

    await test.step('Delete the address', async () => {
      const response = await ShopperApi.deleteAddress(addressId!);
      expectStatus(response, 204);
    });

    await test.step('Verify the address is gone', async () => {
      const response = await ShopperApi.getAddresses();
      expectStatus(response, 200);
      const data = await readData(response) as Record<string, unknown>[];
      expect(data.some((item) => item.addressId === addressId)).toBe(false);
    });
  });

  test.afterAll(async ({ ShopperApi }) => {
    if (addressId !== undefined) {
      await ShopperApi.deleteAddress(addressId);
    }
  });
});
