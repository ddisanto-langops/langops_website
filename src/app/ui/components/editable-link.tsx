"use client";

import { useState, ChangeEvent } from "react"
import { Copy, Check, Pencil, Save, X } from "lucide-react";


interface EditableLinkProps {
    link: string
    name: string
    displayName: string
    onChange: (event: ChangeEvent<HTMLInputElement>) => void
}

export function EditableLink({ link, name, displayName, onChange } : EditableLinkProps) {
    const [url, setURL] = useState(link)
    const [isEditing, setIsEditing] = useState(false)
    const [isCopied, setIsCopied] = useState(false)

    const handleEditButton = () => {
        setIsEditing(true)
    }
    const handleCancelButton = () => {
        setIsEditing(false)
        setURL(link)
    }

    const handleSaveButton = () => {
        onChange({
            target: { name, value: url }
        } as ChangeEvent<HTMLInputElement>)
        
        setIsEditing(false)
    }
    
    const handleCopy = async () => {
        await navigator.clipboard.writeText(url)
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
    };

    return (
        <div className="bg-sky-800 p-2 rounded-lg shadow-md shadow-sky-600/30">
            <div className="flex flex-col text-white text-xs text-center">
                <h1>{displayName}</h1>
            </div>
            <div className="flex flex-row gap-2">
                <input
                    className="bg-slate-600/70 text-white p-2 rounded-md h-auto transition duration-200 focus:outline-none focus:border-sky-200 focus:shadow-md focus:shadow-sky-200/25"
                    type="url"
                    name={name}
                    disabled={!isEditing}
                    value={url}
                    onChange={(e) => setURL(e.target.value)}
                />
                {
                    !isEditing ?
                    <>
                        <button
                            className="h-auto w-auto bg-blue-600 hover:bg-blue-700 rounded-md text-white cursor-pointer p-2"
                            onClick={handleEditButton}
                        >
                            <Pencil className="w-4 h-4"></Pencil>
                        </button>
                        <button
                            type="button"
                            onClick={handleCopy}
                            aria-label={isCopied ? 'Copied' : 'Copy to clipboard'}
                            className={isCopied ? "cursor-pointer inline-flex items-center gap-1.5 bg-green-600 p-2 rounded-md" : "cursor-pointer inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 p-2 rounded-md"}
                            >
                                {isCopied ? <Check className="w-4 h-4 text-white" /> : <Copy className="w-4 h-4 text-white" />}
                        </button>
                    </>
                    : null
                }
                {
                    isEditing ?
                    <>
                        <button
                        className="h-auto w-auto bg-blue-600 hover:bg-blue-700 rounded-md text-white cursor-pointer p-2"
                            onClick={handleSaveButton}
                        >
                            <Save 
                                className="w-4 h-4"
                                onClick={handleSaveButton}
                            >
                            </Save>
                        </button>
                        <button
                            className="h-auto w-auto bg-slate-200/30 hover:bg-slate-400/30 rounded-md text-white p-2 cursor-pointer"
                            onClick={handleCancelButton}
                        >
                            <X className="w-4 h-4"></X>
                        </button>
                    </>
                    : null
                }
            </div>
        </div>
    )
}