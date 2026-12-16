import { Suspense } from "react";
import { NavBar } from "../ui/nav";
import { IdmlSelectors } from "./components/selectors";
import { IdmlTextbox } from "./components/textboxes";

export default function IdmlPage() {
    return (
        <div>
            <NavBar></NavBar>
            <div className="grid justify-items-center bg-sky-700 w-[40%] p-4 mx-auto rounded-md">
                <h1 className="text-amber-100 font-bold text-xl">Label an IDML File</h1>
                <p className="text-amber-100">
                    Use this page to apply Crowdin string labels to any IDML file, grouping by article. This allows easy assignment of individual articles to translators in Crowdin.
                </p>
            </div>
            <div>
                <Suspense>
                    <IdmlSelectors />
                </Suspense>
            </div>
            <div>
                <Suspense>
                    <IdmlTextbox />
                </Suspense>
            </div>
        </div>
    )
}