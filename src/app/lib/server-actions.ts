/**
 * IMPORTANT NOTES: LANGOPS API HANDLER
 * READ THIS TO AVOID WASTING YOUR TIME!
 *  1.  A LEADING slash is not needed when calling apiRequest(),
 *      because it is automatically inserted in the API handler (langops-api.ts).
 *      If you accidentally insert a LEADING slash in the server actions below,
 *      your request WILL return a 404, and logs will not necessarily show the extra slash!
 *  
 *  2.  The LangOps API handler (langops-api.ts) automatically parses JSON, 
 *      so don't call res.json() again for those server actions!
 *      This does not apply to other APIs, like Crowdin.
*/


"use server";

import { apiRequest } from "./langops-api";
import { revalidatePath } from "next/cache";
import { CrowdinFilesResponse, CrowdinProjectResponse, LangOpsProduct, ProductCountRepsonse, StringMapItem, StringMapResponse, WebhookFailure, WordCountResponse } from "./types";

export async function getProductCount(query: string) {
    try {
        const res = await apiRequest(`products/productcount?${query}`, {method: 'GET'})
        return res as unknown as ProductCountRepsonse
    } catch {
        return null
    }
}

export async function getWordCount(query: string) {
    try {
        const res = await apiRequest(`products/wordcount?${query}`, {method: 'GET'})
        return res as unknown as WordCountResponse
    } catch {
        return null
    }
}

export async function getProduct(id: string) {
    try {
        const res = await apiRequest(`products/${id}`, {
            method: 'GET'
        })
        return res as unknown as LangOpsProduct
    } catch {
        return null
    }
}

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

export async function softDelete(id: string) {
    try {
        const res = await apiRequest(`products/delete/${id}`, {
            method: 'DELETE'
        })
        revalidatePath("/products")
        return res.status
    } catch {
        return null
    }
}

export async function permanentDelete(id: string) {
    try {
        const res = await apiRequest(`products/permanent-delete/${id}`, {
            method: 'DELETE'
        })
        revalidatePath("/products")
        return res.status
    } catch {
        return null
    }
}

export async function getCrowdinProjects() {
    try {
        const crowdinToken = process.env.CROWDIN_TOKEN
        const res = await fetch(`https://api.crowdin.com/api/v2/projects`, {
            method: 'GET',
            headers: {
                "Authorization": `Bearer ${crowdinToken}`
            }
        })
        const data: CrowdinProjectResponse = await res.json()
        return data
    } catch  {
        return null 
    }
}

export async function getProjectFiles(projectId: number) {
    const crowdinToken = process.env.CROWDIN_TOKEN
    try {
        const res = await fetch(`https://api.crowdin.com/api/v2/projects/${projectId}/files`, {
            method: 'GET',
            headers: {
                "Authorization": `Bearer ${crowdinToken}`
            }
        })
        const data: CrowdinFilesResponse = await res.json()
        return data
    } catch {
        return null
    }
}

export async function getStringMap(projectId: number, fileId: number) {
    try {
        const res = await apiRequest(`idml/map?projectId=${projectId}&fileId=${fileId}`, {
            method: 'GET'
        })
        return res as unknown as StringMapResponse

    } catch {
        return null
    }
}


export async function getFailedWebhooks() {
    try {
        const res = await apiRequest(`webhooks/failures`, {
            method: 'GET'
        })
        return res as unknown as WebhookFailure[]
    } catch {
        return null
    }
}

export async function deleteFailedWebhook(id: string) {
    try {
        const res = await apiRequest(`webhooks/failures/delete/${id}`, {
            method: 'DELETE'
        })
        revalidatePath("/logs/api")
        return res
    } catch {
        return null
    }
}

export async function labelIdml(projectId: number, stringMap: StringMapItem[]) {
    try {
        const res = await apiRequest(`idml/label/${projectId}`, { 
            method: 'POST',
            body: JSON.stringify(stringMap)
        })
        return res
    } catch {
        return null
    }
}