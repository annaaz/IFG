import { createApi } from "@reduxjs/toolkit/query/react";
import { PAGE_SIZE } from "@/lib/constants";
import { parseSort } from "@/lib/filters";
import { baseQueryWithSimulatedFailure } from "@/store/api/baseQuery";
import type {
  CreateProductPayload,
  DirectoryFilters,
  Product,
  ProductCategory,
  ProductsResponse,
  UpdateProductPayload,
} from "@/types/product";

function buildListUrl(filters: DirectoryFilters): {
  url: string;
  params: Record<string, string | number>;
} {
  const skip = (filters.page - 1) * PAGE_SIZE;
  const { sortBy, order } = parseSort(filters.sort);
  const params: Record<string, string | number> = {
    limit: PAGE_SIZE,
    skip,
  };
  if (sortBy) params.sortBy = sortBy;
  if (order) params.order = order;

  if (filters.search) {
    return {
      url: "/products/search",
      params: { ...params, q: filters.search },
    };
  }

  if (filters.category) {
    return {
      url: `/products/category/${filters.category}`,
      params,
    };
  }

  return { url: "/products", params };
}

export const productsApi = createApi({
  reducerPath: "productsApi",
  baseQuery: baseQueryWithSimulatedFailure,
  tagTypes: ["Products", "Categories", "Product"],
  endpoints: (builder) => ({
    getProducts: builder.query<ProductsResponse, DirectoryFilters>({
      query: (filters) => buildListUrl(filters),
      transformResponse: (
        response: ProductsResponse,
        _meta,
        arg,
      ): ProductsResponse => {
        if (arg.search && arg.category) {
          const products = response.products.filter(
            (product) => product.category === arg.category,
          );
          return { ...response, products, total: products.length };
        }
        return response;
      },
      providesTags: (result) =>
        result
          ? [
              ...result.products.map((product) => ({
                type: "Product" as const,
                id: product.id,
              })),
              { type: "Products", id: "LIST" },
            ]
          : [{ type: "Products", id: "LIST" }],
    }),
    getCategories: builder.query<ProductCategory[], void>({
      query: () => "/products/categories",
      transformResponse: (response: unknown): ProductCategory[] => {
        if (!Array.isArray(response)) return [];
        return response.map((item) => {
          if (typeof item === "string") {
            return { slug: item, name: item, url: "" };
          }
          const record = item as Record<string, unknown>;
          const slug = String(record.slug ?? record.name ?? "");
          const name = String(record.name ?? record.slug ?? "");
          const url = String(record.url ?? "");
          return { slug, name, url };
        });
      },
      providesTags: [{ type: "Categories", id: "LIST" }],
    }),
    getProduct: builder.query<Product, number>({
      query: (id) => `/products/${id}`,
      providesTags: (_result, _error, id) => [{ type: "Product", id }],
    }),
    createProduct: builder.mutation<Product, CreateProductPayload>({
      query: (body) => ({
        url: "/products/add",
        method: "POST",
        body,
      }),
      invalidatesTags: [{ type: "Products", id: "LIST" }],
    }),
    updateProduct: builder.mutation<
      Product,
      { id: number; body: UpdateProductPayload }
    >({
      query: ({ id, body }) => ({
        url: `/products/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: (_result, _error, arg) => [
        { type: "Product", id: arg.id },
        { type: "Products", id: "LIST" },
      ],
    }),
    deleteProduct: builder.mutation<{ id: number; isDeleted?: boolean }, number>(
      {
        query: (id) => ({
          url: `/products/${id}`,
          method: "DELETE",
        }),
        invalidatesTags: (_result, _error, id) => [
          { type: "Product", id },
          { type: "Products", id: "LIST" },
        ],
      },
    ),
  }),
});

export const {
  useGetProductsQuery,
  useGetCategoriesQuery,
  useGetProductQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productsApi;
