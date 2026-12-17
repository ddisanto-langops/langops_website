"use client"

import { ChangeEvent, useState } from 'react';
import { LangOpsProduct } from "@/app/lib/types";
import { capitalize, dateTimeFormat } from '@/app/lib/functions';
import CopyButton from '@/app/ui/components/copy-button'
import { statusEnum, supportedLanguageEnum } from '@/app/lib/enums';
import ISO6391 from 'iso-639-1'
import { useRouter } from 'next/navigation';
import { editProduct } from '@/app/lib/server-actions';
import { EditableLink } from '../editable-link';
import { X } from 'lucide-react';

interface ModalDetailsProps {
  product: LangOpsProduct
}

export function EditModal({ product }: ModalDetailsProps) {
    const inputStyles = "rounded-md bg-sky-500/50 p-2 text-white overflow-scroll"
    const selectStyles = "field-sizing-content rounded-md bg-sky-500/50 p-2 cursor-pointer text-white"

    const router = useRouter()

    const [modalData, setModalData] = useState<LangOpsProduct>(product)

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
    
    return (
        <div className="max-h-[90vh] w-full flex flex-col z-30 justify-self-center">
            <div className="relative flex items-center justify-center pb-2">
                <span className="font-bold text-white text-xl">
                Edit Product
                </span>
                <button
                    type="button"
                    aria-label="Close modal"
                    className="absolute top-0 right-0 bg-slate-400/50 rounded-md p-2 text-white cursor-pointer hover:bg-slate-600/50"
                    onClick={handleCancel}
                >
                    <X className="w-4 h-4" />
                </button>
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
                {product.youtubeData?.youTubeUrl ? (
                <CopyButton
                    buttonText="Copy YouTube URL"
                    textToCopy={product.youtubeData.youTubeUrl}
                />
                ) : null}
            </div>

            <div className="text-white grid grid-cols-[0.2fr_1fr] p-4 gap-3 items-center text-right w-[80%] mx-auto overflow-y-auto">
                <h2>Title:</h2>
                <input
                name="trelloData.title"
                value={modalData.trelloData.title ?? ""}
                className={inputStyles}
                onChange={handleChange}
                />

                <h2>Localized Title:</h2>
                <input
                name="trelloData.localizedTitle"
                value={modalData.trelloData.localizedTitle ?? ""}
                className={inputStyles}
                onChange={handleChange}
                />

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

                <h2>Due:</h2>
                <input
                name="trelloData.dueDate"
                value={dateTimeFormat(modalData.trelloData.dueDate) ?? ""}
                className={inputStyles}
                onChange={handleChange}
                />

                <h2>Last Activity:</h2>
                <input
                name="trelloData.dateLastActivity"
                value={dateTimeFormat(modalData.trelloData.dateLastActivity) ?? ""}
                className={inputStyles}
                onChange={handleChange}
                />

                <h2>Words:</h2>
                <input
                type="number"
                name="trelloData.wordCount"
                value={modalData.trelloData.wordCount ?? 0}
                className={inputStyles}
                onChange={handleChange}
                />

                <h2>Translation Progress:</h2>
                <input
                type="number"
                name="crowdinData.translationProgress"
                value={modalData.crowdinData?.translationProgress ?? 0}
                className={inputStyles}
                onChange={handleChange}
                />

                <h2>Approval Progress:</h2>
                <input
                type="number"
                name="crowdinData.approvalProgress"
                value={modalData.crowdinData?.approvalProgress ?? 0}
                className={inputStyles}
                onChange={handleChange}
                />
            </div>

            <div className="flex flex-row p-4 justify-center gap-6">
                <button
                type="button"
                className="bg-blue-600 p-2 rounded-md cursor-pointer hover:bg-blue-700 text-white font-bold transition-colors duration-200"
                onClick={handleSave}
                >
                Save
                </button>
                <button
                type="button"
                className="bg-slate-300/50 p-2 rounded-md cursor-pointer hover:bg-slate-500/50 text-white font-bold transition-colors duration-200"
                onClick={handleCancel}
                >
                Cancel
                </button>
            </div>
        </div>
    )
}
