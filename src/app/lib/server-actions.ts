"use server"

import { apiRequest } from "./langops-api";
import { revalidatePath } from "next/cache";
import { LangOpsProduct } from "./types";

export async function restoreProduct(id: string) {
    const res = await apiRequest(`products/restore/${id}`, {method: 'PATCH'})
    revalidatePath('/products')
    return res.status
}

export async function editProduct(product: LangOpsProduct) {
    const res = await apiRequest(`products/user-edit/${product.trelloData.id}`, {
        method: 'PATCH',
        body: JSON.stringify(product)
    })
    revalidatePath('/products')
    return res.status
}