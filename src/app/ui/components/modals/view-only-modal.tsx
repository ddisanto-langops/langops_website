"use client"

import { useRouter } from 'next/navigation'
import ISO6391 from 'iso-639-1'
import { LangOpsProduct } from "@/app/lib/types"
import { capitalize, dateTimeFormat } from '@/app/lib/functions'
import Link from 'next/link';
import { buttonStyles } from '@/app/lib/styles'
import { restoreProduct } from '@/app/lib/server-actions'
import { X } from 'lucide-react'
import CopyButtonLarge from '@/app/ui/components/copy-button-large'
import { CopyButtonSmall } from '../copy-button-small'

interface ModalDetailsProps {
  product: LangOpsProduct
}

export function ViewOnlyModal({ product } : ModalDetailsProps) {
  const inputStyles = "truncate bg-sky-600/70 rounded-md h-full p-2"

  const router = useRouter()

  const handleRestore = async (id: string) => {
    await restoreProduct(id)
  }

  const handleClose = () => {
    router.back()
  }
  return (
    <div className='max-h-[90vh] flex flex-col  w-full'>
      <button
        type="button"
        aria-label="Close modal"
        className="absolute right-2 top-2 bg-slate-400/50 rounded-md p-2 text-white cursor-pointer hover:bg-slate-600/50"
        onClick={handleClose}
      >
        <X className="w-4 h-4" />
      </button>
      <span className="text-center font-bold text-white text-xl p-4">
        Product Details
      </span>
      <p className="text-center text-amber-100 bg-blue-900/70 rounded-md p-2 m-6 w-fit self-center">{`This product has status "${product.productStatus}" and cannot be edited here. ` }
        {
          product.productStatus !== 'deleted' ?
          <Link 
            className='text-orange-400 underline'
            href={product.trelloData.url} 
            rel='noopener noreferrer' 
            target='_blank'
          > 
            Please edit on Trello.
          </Link>
        : null
        }
      </p>
      {
        product.productStatus === 'deleted' ?
          <div className='flex flex-row gap-6 justify-content-center justify-self-center'>
            <button className='bg-red-600 p-2 rounded-md cursor-pointer hover:bg-red-700'>Delete Permanently</button>
            <button
              type='button'
              className='bg-green-600 p-2 rounded-md cursor-pointer hover:bg-green-700'
              onClick={() => handleRestore(product.trelloData.id)}
            >
              Restore
            </button>
          </div>
        : null
      }
      <div className="flex flex-row justify-self-center justify-center gap-6 m-6">
        {
          product.trelloData.articleUrl ? 
          <CopyButtonLarge buttonText='Copy article URL' textToCopy={product.trelloData.articleUrl} /> :
          null
        }
        {
          product.trelloData.editorUrl ? 
          <CopyButtonLarge buttonText='Copy editor URL' textToCopy={product.trelloData.editorUrl} /> :
          null
        }
        {
          product.crowdinData?.crowdinUrl ? 
          <CopyButtonLarge buttonText='Copy Crowdin URL' textToCopy={product.crowdinData.crowdinUrl} /> :
          null
        }
        {
          product.youtubeData?.youTubeUrl ?
          <CopyButtonLarge buttonText='Copy YouTube URL' textToCopy={product.youtubeData?.youTubeUrl} /> :
          null
        }
        <CopyButtonLarge buttonText='Copy Trello URL' textToCopy={product.trelloData.url} />
      </div>

      <div className='relative flex flex-col items-center min-h-0 flex-1 pb-2 overflow-y-auto h-auto'>
        <div className="text-white grid grid-cols-[0.2fr_1fr_0.2fr] p-4 gap-4 items-center text-right w-[80%] justify-self-center">
          
          <h2>Title:</h2>
          <input 
              disabled={true} 
              defaultValue={product.trelloData.title}
              className={inputStyles}
          >
          </input>
          <CopyButtonSmall textToCopy={product.trelloData.title} />

          <h2>Localized Title:</h2>
          <input 
              disabled={true} 
              defaultValue={product.trelloData.localizedTitle ?? ""}
              className={inputStyles}
          >
          </input>
          <CopyButtonSmall textToCopy={product.trelloData.localizedTitle} />
          
          <h2>Language:</h2>
          <input
            disabled={true}
            defaultValue={ISO6391.getName(product.trelloData.targetLanguage)}
            className={inputStyles}
          >
          </input>
          <span></span>

          <h2>Status:</h2>
          <input
            disabled={true}
            defaultValue={capitalize(product.productStatus)}
            className={inputStyles}
          >
          </input>
          <span></span>

          <h2>Due:</h2>
          <input
            disabled={true}
            defaultValue={dateTimeFormat(product.trelloData.dueDate ?? "")}
            className={inputStyles}
          >
          </input>
          <span></span>

          <h2>Last Activity:</h2>
          <input
            disabled={true}
            defaultValue={dateTimeFormat(product.trelloData.dateLastActivity)}
            className={inputStyles}
          >
          </input>
          <span></span>

          <h2>Words:</h2>
          <input
            disabled={true}
            defaultValue={product.trelloData.wordCount ?? 0}
            className={inputStyles}
          >
          </input>
          <span></span>

          <h2>Translation Progress:</h2>
          <input
            disabled={true}
            defaultValue={product.crowdinData?.translationProgress ?? 0}
            className={inputStyles}
          >
          </input>
          <span></span>

          <h2>Approval Progress:</h2>
          <input
            disabled={true}
            defaultValue={product.crowdinData?.approvalProgress ?? 0}
            className={inputStyles}
          >
          </input>
          <span></span>
          
        </div>
      </div>
      <div className='flex flex-row justify-center gap-10 m-6'>
        <button
          className={`${buttonStyles} bg-red-600 hover:bg-red-800`}
        >
          Delete
        </button>
        <button
          className={`${buttonStyles} bg-zinc-400 hover:bg-zinc-600`}
          onClick={handleClose}
        >
          Close
        </button>
      </div>
    </div>
  
  )
 
}