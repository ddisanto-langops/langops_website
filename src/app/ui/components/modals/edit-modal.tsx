"use client"

import { ChangeEvent, useState, useEffect } from 'react';
import { LangOpsProduct } from "@/app/lib/types";
import { capitalize, dateTimeFormat } from '@/app/lib/functions';
import CopyButton from '@/app/ui/components/copy-button-large'
import { groupDisplayNames, productCodeEnum, statusEnum, supportedLanguageEnum } from '@/app/lib/enums';
import ISO6391 from 'iso-639-1'
import { useRouter } from 'next/navigation';
import { editProduct, permanentDelete, restoreProduct, softDelete } from '@/app/lib/server-actions';
import { EditableLink } from '../editable-link';
import { X } from 'lucide-react';
import { CopyButtonSmall } from '../copy-button-small';
import { UnsavedChangesAlert } from '../unsaved-changes';
import { usePathname } from 'next/navigation';
import CopyButtonLarge from '@/app/ui/components/copy-button-large';

interface ModalDetailsProps {
  product: LangOpsProduct
}

export function EditModal({ product }: ModalDetailsProps) {
    const [fullUrl, setFullUrl] = useState("")
    const pathname = usePathname()

    useEffect(() => {
        setFullUrl(window.location.href)
    }, [pathname])

    useEffect(() => {
        setModalData(product)
    }, [product])

    const inputStyles = "rounded-md bg-sky-800 p-2 text-white overflow-scroll transition duration-200 focus:outline-none focus:border-sky-200 focus:shadow-md focus:shadow-sky-200/25"
    const selectStyles = "field-sizing-content rounded-md bg-sky-800 p-2 cursor-pointer text-white transition duration-200 focus:outline-none focus:border-sky-200 focus:shadow-md focus:shadow-sky-200/25"

    const router = useRouter()

    const [modalData, setModalData] = useState<LangOpsProduct>(product)
    
    const saved = JSON.stringify(modalData) === JSON.stringify(product)

    const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = event.target;

        if (name.includes('.')) {
            const [parentKey, childKey] = name.split('.') as [string, string];
            
            setModalData((prev) => ({
                ...prev,
                [parentKey]: {
                    ...(prev[parentKey as keyof typeof prev] as Record<string, unknown>),
                    [childKey]: value
                }
            }));
        } else {
            setModalData((prev) => ({
                ...prev,
                [name]: value
            }));
        }
    }

    const handleCancel = () => {
        setModalData(product)
        router.back()

    }

    const handleSave = async () => {
        await editProduct(modalData)
        router.back()
    }

    const handleMediaGroups = (selected: string) => {
        const contains = modalData.mediaGroups.includes(selected)
        if (contains) {
            const newGroup = modalData.mediaGroups.filter((group) => group !== selected)
            setModalData((prev) => ({
                ...prev,
                mediaGroups: newGroup
            }))
        } else {
            setModalData((prev) => ({
                ...prev,
                mediaGroups : [...modalData.mediaGroups, selected]
            }))
        }
    }

    const handleRestore = async (id: string) => {
        await restoreProduct(id)
    }
    
    const handleSoftDelete = async (id: string) => {
        await softDelete(id)
    }

    const handlePermanentDelete = async (id: string) => {
        const confirmed = window.confirm("Are you sure you want to permanently delete this product? This action cannot be undone.")
        if (!confirmed) return
        await permanentDelete(id)
        router.back()
    }
    
    return (
        <div className="max-h-[90vh] w-full flex flex-col z-30 justify-self-center">
            <div className="relative flex flex-col items-center justify-center pb-2">
                <span className="font-bold text-white text-xl">
                Edit Product
                </span>
                <UnsavedChangesAlert saved={saved} />
                <button
                    type="button"
                    aria-label="Close modal"
                    className="absolute top-0 right-0 bg-slate-400/50 rounded-md p-2 text-white cursor-pointer hover:bg-slate-600/50"
                    onClick={handleCancel}
                >
                    <X className="w-4 h-4" />
                </button>
            </div>
            <div className='flex flex-row justify-center w-auto'>
                <CopyButtonLarge buttonText='Copy Link to Product' textToCopy={fullUrl} />
            </div>
            

            <div className="flex flex-row flex-wrap justify-center gap-4 my-3">
                {product.trelloData.url ? (
                <EditableLink
                    link={product.trelloData.url}
                    displayName="Trello URL"
                    name="trelloData.url"
                    onChange={handleChange}
                />
                ) : null}
                {product.trelloData.articleUrl ? (
                <EditableLink
                    link={product.trelloData.articleUrl}
                    displayName="Article URL"
                    name="trelloData.articleUrl"
                    onChange={handleChange}
                />
                ) : null}
                {product.trelloData.editorUrl ? (
                <EditableLink
                    link={product.trelloData.editorUrl}
                    displayName="Editor URL"
                    name="trelloData.editorUrl"
                    onChange={handleChange}
                />
                ) : null}
                {product.crowdinData?.crowdinUrl ? (
                <EditableLink
                    link={product.crowdinData.crowdinUrl}
                    displayName="Crowdin URL"
                    name="crowdinData.crowdinUrl"
                    onChange={handleChange}
                />
                ) : null}
                {product.youtubeData?.url ? (
                <CopyButton
                    buttonText="Copy YouTube URL"
                    textToCopy={product.youtubeData.url}
                />
                ) : null}
            </div>

            <div className="text-white grid grid-cols-[0.2fr_1fr_0.2fr] p-4 gap-3 items-center text-right w-[80%] mx-auto overflow-y-auto">
                <h2>Title:</h2>
                <input
                    name="trelloData.title"
                    value={modalData.trelloData.title ?? ""}
                    className={inputStyles}
                    onChange={handleChange}
                />
                <div className='flex flex-justify-start'><CopyButtonSmall textToCopy={modalData.trelloData.title} /></div>

                <h2>Localized Title:</h2>
                <input
                    name="trelloData.localizedTitle"
                    value={modalData.trelloData.localizedTitle ?? ""}
                    className={inputStyles}
                    onChange={handleChange}
                />
                <div className='flex flex-justify-start'><CopyButtonSmall textToCopy={modalData.trelloData.localizedTitle} /></div>

                <h2>Language:</h2>
                <select
                    name="trelloData.targetLanguage"
                    value={modalData.trelloData.targetLanguage ?? ""}
                    className={selectStyles}
                    onChange={handleChange}
                >
                    {supportedLanguageEnum.map((language) => {
                        const code = ISO6391.getCode(language) || language;
                        return (
                        <option key={language} value={code}>
                            {language}
                        </option>
                        );
                    })}
                </select>
                <span></span>

                <h2>Product Code:</h2>
                <select
                    name="trelloData.productCode"
                    value={modalData.trelloData.productCode ?? ""}
                    className={selectStyles}
                    onChange={handleChange}
                >
                    {productCodeEnum.map((productCode) => {
                        return (
                        <option key={productCode} value={productCode}>
                            {productCode}
                        </option>
                        );
                    })}
                </select>
                <span></span>

                <h2>Status:</h2>
                <select
                name="productStatus"
                value={modalData.productStatus}
                className={selectStyles}
                onChange={handleChange}
                >
                {statusEnum.map((status) => {
                    return (
                    <option key={status} value={status}>
                        {capitalize(status)}
                    </option>
                    );
                })}
                </select>
                <span></span>

                <h2>Date Published:</h2>
                <input
                    name="trelloData.datePublished"
                    value={dateTimeFormat(modalData.trelloData.datePublished ?? "")}
                    className={inputStyles}
                    onChange={handleChange}
                />
                <span></span>

                <h2>Date Archived:</h2>
                <input
                    name="trelloData.dateArchived"
                    value={dateTimeFormat(modalData.trelloData.dateArchived ?? "")}
                    className={inputStyles}
                    onChange={handleChange}
                />
                <span></span>

                <h2>Words:</h2>
                <input
                type="number"
                name="trelloData.wordCount"
                value={modalData.trelloData.wordCount ?? 0}
                className={inputStyles}
                onChange={handleChange}
                />
                <span></span>
            </div>

            <div className='flex flex-row flex-wrap gap-4 justify-center items-center m-4 p-4'>
                <p className='text-white'>Media Groups:</p>
                {
                    Object.entries(groupDisplayNames).map((group) => {
                        return (
                            <div
                                key={group[0]}
                                className={modalData.mediaGroups.includes(group[0]) ? "cursor-pointer text-orange-400 bg-blue-600 p-2 rounded-md border border-orange-400" : "cursor-pointer text-white bg-blue-800 opacity-50 hover:bg-blue-600 p-2 rounded-md border border-transparent"}
                                onClick={() => handleMediaGroups(group[0])}
                            >
                                {group[1].toString()}
                            </div>
                        )
                    })
                }
            </div>

            <div className="flex flex-row p-4 justify-center gap-6">
                {
                    product.productStatus === 'deleted' ?
                        <div className='flex flex-row gap-6 justify-content-center justify-self-center'>
                            <button 
                                type='button'
                                className='bg-red-600 p-2 rounded-md cursor-pointer hover:bg-red-700 text-white font-bold'
                                onClick={() => handlePermanentDelete(product.trelloData.id)}
                            >
                                Delete Permanently
                            </button>
                            <button
                                type='button'
                                className='bg-green-600 p-2 rounded-md cursor-pointer hover:bg-green-700 font-bold text-white'
                                onClick={() => handleRestore(product.trelloData.id)}
                            >
                                Restore
                            </button>
                        </div>
                    : 
                    <div>
                        <button
                            type='button'
                            className="bg-red-600 hover:bg-red-700 font-bold rounded-md p-2 text-white cursor-pointer"
                            onClick={() => handleSoftDelete(product.trelloData.id)}
                        >
                            Delete
                        </button>
                    </div>
                }
                <button
                    type="button"
                    disabled={saved}
                    className={saved ? "bg-slate-400 opacity-70 p-2 rounded-md cursor-not-allowed text-white font-bold" : "bg-blue-600 p-2 rounded-md cursor-pointer hover:bg-blue-700 text-white font-bold transition-colors duration-200"}
                    onClick={handleSave}
                >
                    Save
                </button>
                <button
                    type="button"
                    className="bg-slate-300/50 p-2 rounded-md cursor-pointer hover:bg-slate-500/50 text-white font-bold transition-colors duration-200"
                    onClick={handleCancel}
                >
                    Close
                </button>
            </div>
        </div>
    )
}
