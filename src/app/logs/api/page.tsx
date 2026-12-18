"use client";

import { getFailedWebhooks } from "@/app/lib/server-actions"
import { WebhookFailure } from "@/app/lib/types"
import { NavBar } from "@/app/ui/nav";
import { useEffect, useState } from "react"

export default function LangOpsApiLogs() {
    const [webhooks, setWebhooks] = useState<WebhookFailure[] | null>(null)
    useEffect(() => {
        const getWebhooks = async () => {
            const webhooks = await getFailedWebhooks()
            if (webhooks) {
                setWebhooks(webhooks)
            }
            getWebhooks()
        }
       
    }, [])

    return (
        <div>
            <NavBar />
            <div>
                {webhooks?.map((webhook) => {
                    return (
                        <p>{webhook.id}</p>
                    )
                })
            }
            </div>
        </div>
        
    )
}