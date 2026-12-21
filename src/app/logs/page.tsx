import { NavBar } from "../ui/nav";
import Link from 'next/link'

export default function LogsPage() {
        
    return (
        <div>
            <NavBar />
            <h1 className="text-lg text-center text-amber-100">Select an option below to view logs:</h1>
             <div className='flex flex-row g-6 mt-6 flex-wrap justify-center'>
                <Link href={"/logs/api"}>
                    <div className="h-auto w-md cursor-pointer bg-sky-600/80 text-amber-100 p-6 m-6 rounded-lg hover:shadow-lg hover:bg-sky-500/80 hover:shadow-sky-600/30 hover:-translate-y-1 transition-transform duration-300 hover:border hover:border-orange-400">
                        <h3 className='text-lg pt-4 pb-4 font-bold'>LangOps API</h3>
                        <p>View translation products that failed to be edited or created by the API, e.g. because of an invalid request.</p>
                    </div>
                </Link>
             </div>
        </div>
    )
}