"use client";

import Link from "next/link";

export function NavBar() {
    return (
        <div className="bg-slate-900/20 mb-4 w-full shadow-sm shadow-amber-300/50">
            <h1 className="fixed font-serif text-amber-100 font-serif text-3xl p-4"><Link href={"/"}>PCG LangOps</Link></h1>
            <nav
                className="flex flex-row gap-6 text-amber-100 justify-center relative bottom-0 w-full p-4"
            >
                <Link className="h-auto w-auto bg-sky-900 hover:bg-sky-700 rounded-lg p-2" href={"/"}>Home</Link>
                <Link className="h-auto w-auto bg-sky-900 hover:bg-sky-700 rounded-lg p-2" href={"/statistics"}>Translation Statistics</Link>
                <Link className="h-auto w-auto bg-sky-900 hover:bg-sky-700 rounded-lg p-2" href={"/products"}>Search Products</Link>
                <Link className="h-auto w-auto bg-sky-900 hover:bg-sky-700 rounded-lg p-2" href={"/idml"}>Label IDML Files</Link>
            </nav>
        </div>
    )
}