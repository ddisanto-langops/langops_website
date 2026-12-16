"use client";

export interface GetStringsButtonProps {
    projectId: number | null
    fileId: number | null
    handleClick: () => void
    isPending: boolean
}


export function GetArticlesButton({ projectId, fileId, handleClick, isPending }: GetStringsButtonProps) {

    return (
        <button
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer w-auto h-auto p-2 text-white rounded-md justify-self-center m-6"
            disabled={!projectId || !fileId || isPending}
            onClick={handleClick}
        >
            {isPending ? "Loading..." : "Get Articles"}
        </button>
    )
}