"use client";

import { WebhookFailure } from "@/app/lib/types";
import { dateTimeFormat } from "@/app/lib/functions";
import { deleteFailedWebhook, getFailedWebhooks } from "@/app/lib/server-actions";
import { useState, useEffect } from "react";

export function WebhookTable() {
    const [webhooks, setWebhooks] = useState<WebhookFailure[] | null>(null)

    useEffect(() => {
        const getWebhooks = async () => {
            const webhooks = await getFailedWebhooks()
            setWebhooks(webhooks)
        }
       getWebhooks()
    }, [])

    const handleDelete = (id: string) => {
        deleteFailedWebhook(id)
        setWebhooks((prev) => (prev ? prev.filter((webhook) => webhook.id !== id) : null));
    }

    return (
        <div className="flex flex-row justify-center overflow-x-auto rounded-lg border border-amber-300 w-[70%]">
                {
      
                    webhooks ?
                         <table className="text-left text-md text-white">
                            <thead>
                                <tr className="text-center">
                                    <th>Date</th>
                                    <th>Name</th>
                                    <th>Status</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody className="p-4">
                                {
                                    webhooks.map((webhook) => (
                                        <tr key={webhook.id} className="text-center">
                                            <td className="p-3">{dateTimeFormat(webhook.dateCreated)}</td>
                                            <td className="p-3">{webhook.data.action.data.card.name}</td>
                                            <td className="p-3">{webhook.statusCode}</td>
                                            <td className="p-3">
                                                <button
                                                    className="bg-red-600 p-2 rounded-md text-white cursor-pointer hover:bg-red-700"
                                                    onClick={() => handleDelete(webhook.id)}
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                }
                            </tbody>
                        </table>
                    :
                        <p className="text-center text-white m-4 bg-red-800 p-4 rounded-md">No API Logs Found</p>
                }  
            </div>
    )
}