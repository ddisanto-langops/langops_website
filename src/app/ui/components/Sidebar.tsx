import styles from "@/app/ui/nav.module.css"
import Link from "next/link"

export function Sidebar() {
    return (
        <div className={styles.sidebar}>
            <Link href={"/stats"}>Translation Statistics</Link>
            <Link href={"/products"}>View & Search Products</Link>
            <Link href={"/idml"}>Label IDML Files</Link>
            <a>Manage Failed Products</a>
            <a>View API Docs</a>
        </div>
    )
}