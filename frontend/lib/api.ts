import { Product } from '@/types/product';
import { Movie } from '@/types/movie';
import { APIResponse } from '@/types/api';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1';

async function fetcher<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${url}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.json();
}

// Product API
export const productAPI = {
  getAll: async (params?: {
    page?: number;
    limit?: number;
    category?: string;
    minPrice?: number;
    maxPrice?: number;
  }) => {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.category) queryParams.append('category', params.category);
    if (params?.minPrice) queryParams.append('minPrice', params.minPrice.toString());
    if (params?.maxPrice) queryParams.append('maxPrice', params.maxPrice.toString());

    const query = queryParams.toString();
    return fetcher<APIResponse<Product[]>>(`/products${query ? `?${query}` : ''}`);
  },

  getById: async (id: string) => {
    return fetcher<APIResponse<Product>>(`/products/${id}`);
  },

  search: async (query: string, filters?: string, page: number = 0, hitsPerPage: number = 20) => {
    const queryParams = new URLSearchParams({
      q: query,
      page: page.toString(),
      hitsPerPage: hitsPerPage.toString(),
    });
    if (filters) queryParams.append('filters', filters);

    return fetcher<APIResponse<any>>(`/search/products?${queryParams.toString()}`);
  },
};

// Movie API
export const movieAPI = {
  getAll: async (params?: { page?: number; limit?: number }) => {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());

    const query = queryParams.toString();
    return fetcher<APIResponse<Movie[]>>(`/movies${query ? `?${query}` : ''}`);
  },

  getById: async (id: string) => {
    return fetcher<APIResponse<Movie>>(`/movies/${id}`);
  },

  search: async (query: string, filters?: string, page: number = 0, hitsPerPage: number = 20) => {
    const queryParams = new URLSearchParams({
      q: query,
      page: page.toString(),
      hitsPerPage: hitsPerPage.toString(),
    });
    if (filters) queryParams.append('filters', filters);

    return fetcher<APIResponse<any>>(`/search/movies?${queryParams.toString()}`);
  },
};

// Categories API
export const categoryAPI = {
  getAll: async () => {
    return fetcher<APIResponse<string[]>>('/categories');
  },
};
