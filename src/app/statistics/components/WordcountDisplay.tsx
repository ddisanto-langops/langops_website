import { WordCountResponse } from "@/app/lib/types"

interface WordcountDisplayProps {
  wordcount: WordCountResponse | null
}

export function WordcountDisplay({ wordcount }: WordcountDisplayProps) {
  
  if (wordcount?.totalWords) {
    return (
      <div className="text-3xl text-orange-300 text-center p-6 m-6">
        <p>Words Published: {wordcount.totalWords.toLocaleString()}</p>
      </div>
    )
  } else {
    return (
      <div className="text-3xl text-orange-300 text-center p-6 m-6">
        <p>Words Published: {0}</p>
      </div>
    )
  } 
}