import { UrlSearchProps, GetProductFilters } from "../lib/types";
import { toArray, buildQuery } from "../lib/functions";
import { WordcountDisplay } from "./components/WordcountDisplay";
import { ProductCountDisplay } from "./components/ProductCountDisplay";
import { getProductCount, getWordCount } from "../lib/server-actions";

export async function StatsPageData({ searchParams }: UrlSearchProps) {
    const params = await searchParams
    
    const filters: Partial<GetProductFilters> = {
        targetLanguages: toArray(params.targetLanguages),
        productCodes: toArray(params.productCodes),
        mediaGroups: toArray(params.mediaGroups),
        dateFrom: params.dateFrom,
        dateTo: params.dateTo,
        status: ["published", "archived"] // ONLY PRODUCTS THAT ARE PUBLISHED OR ARCHIVED ARE COUNTED ON STATS PAGES
    }
    
    const query = buildQuery(filters)

    const productCount = await getProductCount(query)

    const wordcount = await getWordCount(query)

    return (
        <div>
            <WordcountDisplay wordcount={wordcount} />
            <ProductCountDisplay productCount={productCount} />
        </div>
    )

}