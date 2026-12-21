"use client";

import { ProductCountResponse } from "@/app/lib/types"


interface ProductCountDisplayProps {
    productCount: ProductCountResponse | null
}


export function ProductCountDisplay({ productCount }: ProductCountDisplayProps) {
    return (
        <div className="flex flex-wrap gap-6 text-white font-bold w-[70%] justify-self-center m-6">
            {
            productCount?.data ?
            productCount.data.map((product) => {
                return (
                    <div className="bg-[#0f4085e3] p-3 rounded-lg shadow-md shadow-amber-100/25 w-fit h-auto border-1 border-solid border-slate-500 backdrop-blur-md" key={product.productCode}>
                        <span>{product.productCode}: {product.count}</span>
                    </div>
                )
            }).sort()
            : null
            }
        </div>
    )
}