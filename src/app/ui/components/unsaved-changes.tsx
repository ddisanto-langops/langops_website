import { Info } from "lucide-react"

interface UnsavedChangesAlertProps {
    saved: boolean
}

export function UnsavedChangesAlert({ saved } : UnsavedChangesAlertProps) {
        return (
            <div >
                <p className={saved ? "invisible flex items-center gap-2 bg-orange-300 p-2 m-2 h-fit w-fit text-sm text-black rounded-lg shadow-md shadow-amber-300/50" : "flex items-center gap-2 bg-orange-300 p-2 m-2 h-fit w-fit text-sm text-black rounded-lg shadow-md shadow-amber-300/50"}
                >
                    <Info className='w-4 h-4'></Info>
                    This form contains unsaved changes.
                </p>
            </div>
        )
}