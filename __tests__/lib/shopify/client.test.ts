// __tests__/lib/shopify/client.test.ts
import { describe, it, expect, vi, beforeEach } from "vitest";

describe("shopifyFetch", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.stubEnv("NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN", "test.myshopify.com");
    vi.stubEnv("NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN", "test_token");
  });

  it("throws on non-ok HTTP response", async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 401,
      statusText: "Unauthorized",
    } as Response);

    const { shopifyFetch } = await import("@/lib/shopify/client");
    await expect(shopifyFetch({ query: "{ shop { name } }" })).rejects.toThrow(
      "Shopify fetch failed: 401 Unauthorized"
    );
  });

  it("throws on GraphQL errors", async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        data: null,
        errors: [{ message: "Field not found" }],
      }),
    } as unknown as Response);

    const { shopifyFetch } = await import("@/lib/shopify/client");
    await expect(shopifyFetch({ query: "{ badField }" })).rejects.toThrow(
      "Shopify GraphQL error: Field not found"
    );
  });

  it("returns data on success", async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ data: { shop: { name: "AURALIS" } } }),
    } as unknown as Response);

    const { shopifyFetch } = await import("@/lib/shopify/client");
    const result = await shopifyFetch<{ shop: { name: string } }>({
      query: "{ shop { name } }",
    });
    expect(result.data.shop.name).toBe("AURALIS");
  });
});
