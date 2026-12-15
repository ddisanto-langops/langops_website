"use server"

import { apiRequest } from "./langops-api";
import { revalidatePath } from "next/cache";
import { CrowdinFilesResponse, CrowdinProjectResponse, LangOpsProduct } from "./types";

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