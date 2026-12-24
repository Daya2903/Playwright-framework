
import { APIResponse, expect } from '@playwright/test';
import Ajv from 'ajv';

/** Assert the response status before its body is read. */
export function expectStatus(response: APIResponse, code: number): void {
  expect(response.status()).toBe(code);
}

/** Read the data property from a Swagger response structure. */
export async function readData(response: APIResponse): Promise<unknown> {
  const body = await response.json();
  return body.data;
}

/** Validate data against a JSON schema. */
export function validateSchema(data: unknown, schema: object): boolean {
  const ajv = new Ajv({ allErrors: true });

  const validate = ajv.compile(schema);

  const result = validate(data);

  if (result instanceof Promise) {
    throw new Error('Asynchronous JSON schema validation is not supported');
  }

  return !result;
}
