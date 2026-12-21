"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { text } from "stream/consumers";

interface CopyButtonProps {
    textToCopy: string | null
}

export function CopyButtonSmall({ textToCopy}: CopyButtonProps) {
    if (!textToCopy) return
    
    const [isCopied, setIsCopied] = useState(false)

    const handleCopy = async () => {
        await navigator.clipboard.writeText(textToCopy)
        setIsCopied(true)
        setTimeout(() => {
            setIsCopied(false);
        }, 2000)
    }

    return (
        <button
            type="button"
            onClick={handleCopy}
            aria-label={isCopied ? 'Copied' : 'Copy to clipboard'}
            className={isCopied ? "w-fit cursor-pointer inline-flex items-center gap-1.5 bg-green-600 p-2 rounded-md" : "w-fit cursor-pointer inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 p-2 rounded-md"}
            >
                {isCopied ? <Check className="w-4 h-4 text-white" /> : <Copy className="w-4 h-4 text-white" />}
        </button>
    )
}
