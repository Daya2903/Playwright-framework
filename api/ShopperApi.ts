import { APIRequestContext, APIResponse } from '@playwright/test';
import { ENV } from '@config/envconfig';

export class ShopperApi {
  private userId?: number;
  private token?: string;

  constructor(private readonly request: APIRequestContext) {}

  /** Log in the shopper and store the user ID and JWT token. */
  async login(): Promise<APIResponse> {
    const response = await this.request.post('users/login', {
      data: {
        email: ENV.apiEmail,
        password: ENV.apiPassword,
        role: 'SHOPPER',
      },
    });

    if (response.ok()) {
      const body = await response.json();
      this.userId = body.data.userId;
      this.token = body.data.jwtToken;
    }

    return response;
  }

  /** Get products for the requested zone. */
  async getProducts(zoneId: string): Promise<APIResponse> {
    return this.request.get('products', {
      params: { zoneId },
      headers: this.authHeaders(),
    });
  }

  /** Get a product by ID. */
  async getProduct(id: number): Promise<APIResponse> {
    return this.request.get(`products/${id}`, {
      headers: this.authHeaders(),
    });
  }

  /** Get the shopper profile. */
  async getProfile(): Promise<APIResponse> {
    return this.request.get(`shoppers/${this.requireUserId()}`, {
      headers: this.authHeaders(),
    });
  }

  /** Update the shopper profile. */
  async updateProfile(data: Record<string, unknown>): Promise<APIResponse> {
    return this.request.patch(`shoppers/${this.requireUserId()}`, {
      data,
      headers: this.authHeaders(),
    });
  }

  /** Add an address for the shopper. */
  async addAddress(data: Record<string, unknown>): Promise<APIResponse> {
    return this.request.post(`shoppers/${this.requireUserId()}/address`, {
      data,
      headers: this.authHeaders(),
    });
  }

  /** Get all addresses for the shopper. */
  async getAddresses(): Promise<APIResponse> {
    return this.request.get(`shoppers/${this.requireUserId()}/address`, {
      headers: this.authHeaders(),
    });
  }

  /** Update an address by ID. */
  async updateAddress(id: number, data: Record<string, unknown>): Promise<APIResponse> {
    return this.request.put(`shoppers/${this.requireUserId()}/address/${id}`, {
      data,
      headers: this.authHeaders(),
    });
  }

  /** Delete an address by ID. */
  async deleteAddress(id: number): Promise<APIResponse> {
    return this.request.delete(`shoppers/${this.requireUserId()}/address/${id}`, {
      headers: this.authHeaders(),
    });
  }

  private authHeaders(): Record<string, string> {
    return this.token ? { Authorization: `Bearer ${this.token}` } : {};
  }

  private requireUserId(): number {
    if (this.userId === undefined) {
      throw new Error('Login is required before calling shopper endpoints');
    }
    return this.userId;
  }
}
