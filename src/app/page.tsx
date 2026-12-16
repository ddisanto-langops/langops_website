import '@/app/globals.css'
import { NavBar } from './ui/nav';
import Link from 'next/link'

export default function Home() {
  return (
    <div>
      <NavBar />
      <div className="bg-sky-600/80 text-amber-100 p-6 m-6 rounded-lg shadow-lg shadow-sky-600/30">
        <h2 className="font-sans text-amber-100 font-bold text-3xl text-center m-4 mb-6">Welcome to the PCG LangOps Website!</h2>
        <p className='text-lg'>This website offers tools for <strong>Language Managers</strong>, <strong>Administrative Assistants</strong>, and <strong>Solutions Architects</strong>.</p>
        <p className='text-lg'>You can find and track translation products across their lifecycle, filter statistics, and activate custom automations.</p>
          <p className='font-bold m-2 text-lg'>Features:</p>
        <ul>
            <li className='text-lg m-2 ml-6'>📊 <Link className="text-orange-400" href={"/stats"}>View and filter</Link> translations statistics</li>
            <li className='text-lg m-2 ml-6'>🔍 <Link className="text-orange-400" href={"/products"}>Search for and edit products</Link> relevant to your language</li>
            <li className='text-lg m-2 ml-6'>🔖 <Link className="text-orange-400" href={"/idml"}>Label individual articles</Link> from inDesign documents uploaded to Crowdin</li>
            <li className='text-lg m-2 ml-6'>⚠️ <Link className="text-orange-400" href={"/logs"}>Inspect</Link> logs for failed webhooks</li>
            <li className='text-lg m-2 ml-6'>📖 Consult the PCG LangOps<span> </span>
                <a 
                    href='https://api.pcglangops.com/redoc'
                    target='_blank'
                    rel='noopener noreferrer'
                    className="text-orange-300"
                >
                API documentation
                </a>  to plan automations
            </li>
        </ul>
        <p className='text-sm m-6'>Note: Data on this site is refreshed in near-real time.<br/>In some cases, changes may take a few moments to show up on the website.</p>
      </div>        
    </div>
  );
}
