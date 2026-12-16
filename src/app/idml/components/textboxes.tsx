"use client";

import { getStringMap } from "@/app/lib/server-actions";
import { useState, useTransition, startTransition } from "react";
import { useSearchParams } from "next/navigation";
import { StringMapResponse } from "@/app/lib/types";
import { GetArticlesButton } from "./get-articles-button";

export function IdmlTextbox() {
    const searchParams = useSearchParams()

    const projectId = Number(searchParams.get("project"))
    const fileId = Number(searchParams.get("file"))

    const [stringMap, setStringMap] = useState<StringMapResponse | null>(null)
    const [isPending, startTransition] = useTransition()
    
    const handleClick = () => {
        if (!projectId || !fileId) return
        startTransition(async () => {
            const map = await getStringMap(projectId, fileId)
            setStringMap(map)
        })
    }

    return (
        <div>
            <div className="flex flex-row justify-center">
                <GetArticlesButton 
                    projectId={projectId} 
                    fileId={fileId} 
                    handleClick={handleClick}
                    isPending={isPending}
                />
            </div>
            <div className="flex flex-col gap-6 p-4 w-full">
                {
                    stringMap?.data.map((article) => {
                        return (
                            <div 
                                className="grid grid-cols-2 gap-4 items-center"
                                key={article.contextIdentifier}
                            >
                                <textarea
                                    className="bg-slate-800 text-white p-6 rounded-md m-4 w-full h-[200px] border border-orange-300 custom-scrollbar"
                                    readOnly
                                    rows={Math.max(article.map.strings.length, 2)}
                                    value={article.map.strings.join("\n")}
                                />
                                <input
                                    className="bg-slate-800 text-orange-300 w-half m-4 p-2 rounded-md"
                                    placeholder="Provide a title..."
                                >
                                </input>
                            </div>
                        )
                    })
                }
            </div>
        </div>
        
    )
}