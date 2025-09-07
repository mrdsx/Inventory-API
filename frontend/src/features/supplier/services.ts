import { apiClient, BaseAPIResponse, ENDPOINTS } from "@/app/lib";
import {
  PaginatedSuppliersResponse,
  Supplier,
  SupplierResponse,
} from "./types";

const { suppliers } = ENDPOINTS;

export async function deleteSupplierById(
  id: SupplierResponse["id"],
): Promise<BaseAPIResponse> {
  return await apiClient<BaseAPIResponse>(`${suppliers}/${id}`, {
    requestInit: {
      method: "DELETE",
    },
    errorMessage: "Failed to delete supplier",
  });
}

export async function fetchSupplierById(
  id: SupplierResponse["id"],
): Promise<SupplierResponse> {
  return await apiClient<SupplierResponse>(`${suppliers}/${id}`, {
    errorMessage: "Failed to fetch supplier",
  });
}

export async function fetchSuppliers(
  page: number = 1,
  itemsPerPage: number = 10,
): Promise<PaginatedSuppliersResponse> {
  return await apiClient<PaginatedSuppliersResponse>(
    `${suppliers}?page=${page}&size=${itemsPerPage}`,
    { errorMessage: "Failed to fetch suppliers" },
  );
}

export async function postSupplier(
  supplier: Supplier,
): Promise<BaseAPIResponse> {
  return await apiClient<BaseAPIResponse>(suppliers, {
    requestInit: {
      body: JSON.stringify(supplier),
      headers: {
        "Content-Type": "application/json",
      },
      method: "POST",
    },
    errorMessage: "Failed to create supplier",
  });
}

export async function updateSupplier(
  supplier: Supplier,
  id: SupplierResponse["id"],
): Promise<SupplierResponse> {
  return await apiClient<SupplierResponse>(`${suppliers}/${id}`, {
    requestInit: {
      body: JSON.stringify(supplier),
      headers: {
        "Content-Type": "application/json",
      },
      method: "PUT",
    },
    errorMessage: "Failed to update supplier",
  });
}
