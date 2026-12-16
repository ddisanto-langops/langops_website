import '@/app/globals.css'
import { NavBar } from './ui/nav';
import Link from 'next/link'
import { 
  ChartBar,
  Search,
  File,
  Logs
} from 'lucide-react';

export default function Home() {
  return (
    <div>
      <NavBar />
      <h2 className="font-sans text-amber-100 font-bold text-3xl text-center m-4 mb-6">Welcome to the PCG LangOps Website!</h2>
      <p className='text-lg text-center text-amber-100'>This website offers tools for <strong>Language Managers</strong>, <strong>Administrative Assistants</strong>, and <strong>Solutions Architects</strong>.</p>
      <p className='text-lg text-center text-amber-100'>You can find and track translation products across their lifecycle, filter statistics, and activate custom automations.</p>
      
      <div className='flex flex-row g-6 mt-6 flex-wrap justify-center'>
        <Link href={"/statistics"}>
          <div className="h-auto w-md cursor-pointer bg-sky-600/80 text-amber-100 p-6 m-6 rounded-lg hover:shadow-lg hover:bg-sky-500/80 hover:shadow-sky-600/30 hover:-translate-y-4 transition-transform duration-300">
            <ChartBar className='w-8 h-8'></ChartBar>
            <h3 className='text-lg pt-4 pb-4 font-bold'>View and sort translation statistics</h3>
            <p>View the word count and product type of published and archived translations for all supported languages. You can filter this by product code, media group, and language.</p>
          </div>
        </Link>

        <Link 
          href={"/products"}
        >
          <div className="h-auto w-md cursor-pointer bg-sky-600/80 text-amber-100 p-6 m-6 rounded-lg hover:shadow-lg hover:bg-sky-500/80 hover:shadow-sky-600/30 hover:-translate-y-4 transition-transform duration-300">
            <Search className='w-8 h-8'></Search>
            <h3 className='text-lg pt-4 pb-4 font-bold'>Search for and edit products</h3>
            <p>View full details on all products in the database, including status, localized title, and translation progress. Easily copy or edit links. Pending products are view-only.</p>
          </div>
        </Link>
        
        <Link href={"/idml"}>
          <div className="h-auto w-md cursor-pointer bg-sky-600/80 text-amber-100 p-6 m-6 rounded-lg hover:shadow-lg hover:bg-sky-500/80 hover:shadow-sky-600/30 hover:-translate-y-4 transition-transform duration-300">
            <File className='w-8 h-8'></File>
            <h3 className='text-lg pt-4 pb-4 font-bold'>Label IDML files</h3>
            <p>Apply Crowdin string labels to any IDML file, grouping by article. This allows easy assignment of individual articles to translators in Crowdin, while avoiding loss of context.</p>
          </div>
        </Link>
        
        <Link href={"/logs"}>
          <div className="h-auto w-md cursor-pointer bg-sky-600/80 text-amber-100 p-6 m-6 rounded-lg hover:shadow-lg hover:bg-sky-500/80 hover:shadow-sky-600/30 hover:-translate-y-4 transition-transform duration-300">
            <Logs className='w-8 h-8'></Logs>
            <h3 className='text-lg pt-4 pb-4 font-bold'>View Logs</h3>
            <p>Inspect logs for LangOps automations to easily diagnose problems with automations.</p>
          </div>
        </Link>
      </div>   

      <p className='text-sm text-amber-100 m-6'>Note: Data on this site is refreshed in near-real time.<br/>In some cases, changes may take a few moments to show up on the website.</p>     
    </div>
  );
}
