export interface ProductDimensions {
  width: number;
  height: number;
  depth: number;
}

export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  sku: string;
  weight: number;
  dimensions: ProductDimensions;
  thumbnail: string;
  images: string[];
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface ProductCategory {
  slug: string;
  name: string;
  url: string;
}

export type SortOption =
  | ""
  | "price_asc"
  | "price_desc"
  | "title_asc"
  | "title_desc";

export interface DirectoryFilters {
  search: string;
  category: string;
  sort: SortOption;
  page: number;
}

export interface ProductVariation {
  color: string;
  size: string;
  sku: string;
  extraPrice: number;
}

export interface ProductWizardValues {
  title: string;
  brand: string;
  category: string;
  description: string;
  price: number;
  stock: number;
  discountPercentage: number | undefined;
  variations: ProductVariation[];
  weight: number;
  width: number;
  height: number;
  depth: number;
  fragile: boolean;
  hazardousDisclaimer: boolean;
  specialShippingNotes: string;
}

export interface CreateProductPayload {
  title: string;
  brand: string;
  category: string;
  description: string;
  price: number;
  stock: number;
  discountPercentage?: number;
  weight: number;
  dimensions: ProductDimensions;
}

export interface UpdateProductPayload {
  title?: string;
  price?: number;
  stock?: number;
  description?: string;
}
