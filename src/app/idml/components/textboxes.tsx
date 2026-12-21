"use client";

import { getStringMap, labelIdml } from "@/app/lib/server-actions";
import { useState, useTransition } from "react";
import { useSearchParams } from "next/navigation";
import { StringMapResponse } from "@/app/lib/types";
import { GetArticlesButton } from "./get-articles-button";
import { LabelButton } from "./label-idml-button";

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

    const handleChange = (label: string, contextIdentifier: string) => {
       setStringMap((prev) => {
        if (!prev) return null
        return {
            ...prev,
            data: prev.data.map((article) => 
                article.contextIdentifier === contextIdentifier
                    ? {...article,
                        map: {
                            ...article.map,
                            labelText: label
                        }
                    }
                    : article  
            )
        }
       })
    }

    const handleLabel = (projectId: number) => {
        if (!stringMap) return

        startTransition(async () => {
            const result = await labelIdml(projectId, stringMap.data)
            if (result) {
                alert("Labels successfully applied!")
                setStringMap(null)
            }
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
                                    value={article.map.labelText ?? ""}
                                    onChange={(e) => handleChange(e.target.value, article.contextIdentifier)}
                                >
                                </input>
                            </div>
                        )
                    })
                }
            </div>
            <div className="flex flex-row justify-center gap-6">
                <button
                    type="button"
                    className={stringMap?.data ? "text-white bg-red-600 hover:bg-red-700 rounded-md p-2 cursor-pointer w-auto h-auto justify-self-center m-6 font-bold" : "invisible" }
                    onClick={() => setStringMap(null)}
                >
                    Reset
                </button>
                <LabelButton projectId={projectId} isPending={isPending} onClick={() => handleLabel(projectId)} isVisible={stringMap?.data ? true : false} />
            </div>
        </div>
        
    )
}