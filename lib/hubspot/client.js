import "server-only";

const baseUrl = "https://api.hubapi.com";

export class HubSpotClient {
  constructor({ accessToken = process.env.HUBSPOT_ACCESS_TOKEN, fetchImpl = fetch } = {}) {
    this.accessToken = accessToken;
    this.fetchImpl = fetchImpl;
  }

  isConfigured() {
    return Boolean(this.accessToken);
  }

  async request(path, options = {}) {
    if (!this.isConfigured()) {
      return { ok: false, status: "not_configured", data: null };
    }
    const response = await this.fetchImpl(`${baseUrl}${path}`, {
      ...options,
      headers: {
        Authorization: `Bearer ${this.accessToken}`,
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
    });
    if (!response.ok) {
      return { ok: false, status: response.status, data: await response.text() };
    }
    return { ok: true, status: response.status, data: await response.json() };
  }
}
