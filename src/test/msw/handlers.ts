import { http, HttpResponse } from "msw";

export const createdProductResponse = {
  id: 101,
  title: "Cedar Desk Lamp",
  brand: "Indonesia Finance Group",
  category: "lighting",
  description: "A compact lamp with a warm brass finish for workbenches.",
  price: 48,
  stock: 12,
};

export const handlers = [
  http.get("https://dummyjson.com/products/categories", () =>
    HttpResponse.json([
      { slug: "lighting", name: "Lighting", url: "" },
      { slug: "furniture", name: "Furniture", url: "" },
    ]),
  ),
  http.post("https://dummyjson.com/products/add", async ({ request }) => {
    const body = (await request.json()) as Record<string, unknown>;
    return HttpResponse.json({
      ...createdProductResponse,
      ...body,
    });
  }),
  http.get("https://dummyjson.com/products", () =>
    HttpResponse.json({
      products: [
        {
          id: 1,
          title: "Phone",
          description: "A smartphone",
          category: "smartphones",
          price: 100,
          discountPercentage: 0,
          rating: 4,
          stock: 10,
          brand: "Acme",
          sku: "SKU-PHO-1001",
          weight: 1,
          dimensions: { width: 1, height: 1, depth: 1 },
          thumbnail: "https://cdn.dummyjson.com/product-images/1/thumbnail.jpg",
          images: [],
        },
      ],
      total: 1,
      skip: 0,
      limit: 10,
    }),
  ),
];
