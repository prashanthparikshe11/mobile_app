import { apiClient } from "../../../../packages/core/api";
import { HomeResponse, Product } from "../../../../packages/core/types";

export const api = {
  getHome: async (): Promise<HomeResponse> => {
    // TODO: pass token when auth is required by backend
    return apiClient.getHome();
  },
  getProducts: async (): Promise<Product[]> => {
    // TODO: pass token when auth is required by backend
    return apiClient.getProducts();
  },
};
