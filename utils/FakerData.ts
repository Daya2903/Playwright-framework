import { faker } from '@faker-js/faker';

/** Generate address fields accepted by the Swagger Address model. */
export function randomAddress(): Record<string, unknown> {
  return {
    buildingInfo: faker.location.buildingNumber(),
    city: faker.location.city(),
    country: faker.location.country(),
    landmark: faker.location.street(),
    name: faker.person.fullName(),
    phone: faker.phone.number(),
    pincode: faker.helpers.arrayElement([
      '432101',
      '432102',
      '432103',
      '432104',
      '432105',
      '432106',
      '560010',
    ]),
    state: faker.location.state(),
    streetInfo: faker.location.streetAddress(),
    type: faker.helpers.arrayElement(['HOME', 'OFFICE']),
  };
}

/** Generate profile fields accepted by the Swagger ShopperRequest model. */
export function randomProfileUpdate(): Record<string, unknown> {
  return {
    city: faker.location.city(),
    country: faker.location.country(),
    email: faker.internet.email(),
    firstName: faker.person.firstName(),
    gender: faker.helpers.arrayElement(['MALE', 'FEMALE', 'OTHER']),
    lastName: faker.person.lastName(),
    password: faker.internet.password(),
    phone: faker.number.int({ min: 9000000000, max: 9999999999 }),
    state: faker.location.state(),
  };
}
