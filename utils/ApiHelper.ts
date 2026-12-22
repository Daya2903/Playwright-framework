import { APIResponse, expect } from '@playwright/test';
import Ajv, { Schema } from 'ajv';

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
export function validateSchema(data: unknown, schema: Schema): boolean {
  const ajv = new Ajv({ allErrors: true });
  return ajv.validate(schema, data);
}
