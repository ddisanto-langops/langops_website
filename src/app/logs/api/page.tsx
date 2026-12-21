import { NavBar } from "@/app/ui/nav";
import { WebhookTable } from "./components/webhook-table";
import { Suspense } from "react";

export default async function LangOpsApiLogs() {

    return (
        <div className="flex flex-col items-center">
            <NavBar />
             <Suspense fallback={<p className="text-white m-4 bg-blue-600 rounded-md p-2">Loading API Logs...</p>}>
                <WebhookTable />
            </Suspense>
        </div>
    )
}