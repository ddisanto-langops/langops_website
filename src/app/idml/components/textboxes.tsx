"use client";

import { getStringMap } from "@/app/lib/server-actions";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { StringMapResponse } from "@/app/lib/types";

export function IdmlTextbox() {
    const searchParams = useSearchParams()

    const projectId = searchParams.get("project")
    const fileId = searchParams.get("file")

    const [stringMap, setStringMap] = useState<StringMapResponse | null>(null)
    const [fetchActive, setFetchActive] = useState(false)

    useEffect(() => {
        if (!projectId || !fileId) return
        if (!fetchActive) return

        const fetchStringMap = async () => {
            const map = await getStringMap(Number(projectId), Number(fileId))
            setStringMap(map)
        }
        fetchStringMap()
    }, [fetchActive])
    
    const handleClick = () => {
        setFetchActive(!fetchActive)
    }

    return (
        <div className="grid grid-cols-1 w-[50%] h-[2000px] align-items-top">
            <button
                className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer w-[100px] h-[40px] text-white rounded-md justify-self-center m-6"
                disabled={!projectId || !fileId}
                onClick={handleClick}
            >
                Get Articles
            </button>
            {
                stringMap?.data.map((article) => {
                    return (
                        <div key={article.contextIdentifier}>
                            <textarea
                                className="bg-slate-700 text-white p-2 rounded m-4"
                                readOnly
                                rows={Math.max(article.map.strings.length, 2)}
                                value={article.map.strings.join("\n")}
                            />
                            <input
                                className="bg-slate-500"
                                placeholder="Provde a title..."
                            >
                            </input>
                        </div>
                    )
                })
            }
        </div>
    )
}