import React from 'react'
export default function ResultCard({ result }){
  const copy = async () => {
    try { await navigator.clipboard.writeText(result.text); alert('Copied to clipboard') } catch(_){}
  }
  return (
    <div className="card p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Result</h3>
        <button className="btn btn-primary" onClick={copy}>Copy</button>
      </div>
      <pre className="mt-4 whitespace-pre-wrap">{result.text || '(no text found)'}</pre>
      <div className="mt-4 text-sm text-gray-500">Language: {result.language} • Time: {result.millis} ms</div>
    </div>
  )
}
