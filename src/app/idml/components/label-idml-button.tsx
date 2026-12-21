interface buttonProps {
    projectId: number
    isPending: boolean
    isVisible: boolean
    onClick: () => void
}

export function LabelButton({ projectId, isPending, onClick, isVisible } : buttonProps) {
    return (
        <button
            type="button"
            className={isVisible ? "bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer w-auto h-auto p-2 text-white rounded-md justify-self-center m-6 font-bold" : "invisible"}
            disabled={!projectId}
            onClick={onClick}
        >
            {isPending ? "Labeling..." :  "Apply Labels"}
        </button>
    )
}