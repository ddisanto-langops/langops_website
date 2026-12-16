"use client";

import { useState } from "react";
import Link from "next/link";

export function NavBar() {
    const [menuOpen, setMenuOpen] = useState(false)

    const handleMenuButtonClick = () => {
        setMenuOpen(!menuOpen)
    }

    return (
        <div className="bg-slate-900/20 mb-4 w-full shadow-sm shadow-amber-300/50">
            <h1 className="font-serif text-amber-100 font-serif text-3xl p-4"><Link href={"/"}>PCG LangOps</Link></h1>
            <nav
                className="flex flex-row gap-6 text-amber-300 justify-center relative bottom-0 w-full p-4"
            >
                <Link className="h-auto w-auto bg-linear-to-t from-sky-500 to-indigo-500 hover:bg-linear-to-t hover:from-sky-700 to-indigo-700 rounded-lg p-2" href={"/"}>Home</Link>
                <Link className="h-auto w-auto bg-linear-to-t from-sky-500 to-indigo-500 hover:bg-linear-to-t hover:from-sky-700 to-indigo-700 rounded-lg p-2" href={"/stats"}>Translation Statistics</Link>
                <Link className="h-auto w-auto bg-linear-to-t from-sky-500 to-indigo-500 hover:bg-linear-to-t hover:from-sky-700 to-indigo-700 rounded-lg p-2" href={"/products"}>Search Products</Link>
                <Link className="h-auto w-auto bg-linear-to-t from-sky-500 to-indigo-500 hover:bg-linear-to-t hover:from-sky-700 to-indigo-700 rounded-lg p-2" href={"/idml"}>Label IDML Files</Link>
            </nav>
        </div>

    )

}