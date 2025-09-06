import React, { useState } from 'react'
import FileDrop from '../components/FileDrop.jsx'
import ProgressBar from '../components/ProgressBar.jsx'
import ResultCard from '../components/ResultCard.jsx'
import { uploadImage } from '../lib/api.js'

export default function Home(){
  const [file, setFile] = useState(null)
  const [lang, setLang] = useState('eng')
  const [progress, setProgress] = useState(0)
  const [result, setResult] = useState(null)
  const [busy, setBusy] = useState(false)

  const start = async (f) => {
    setFile(f); setProgress(0); setResult(null); setBusy(true)
    try {
      const out = await uploadImage(f, lang, setProgress)
      setResult(out)
    } catch (e) {
      alert('OCR failed: ' + e.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="card p-6">
        <h3 className="text-lg font-semibold mb-4">Upload</h3>
        <div className="flex gap-3 mb-3">
          <label className="text-sm text-gray-600">Language</label>
          <select value={lang} onChange={e=>setLang(e.target.value)} className="border border-border rounded-lg px-3 py-2">
            <option value="eng">English</option>
            <option value="spa">Spanish</option>
            <option value="fra">French</option>
            <option value="deu">German</option>
          </select>
        </div>
        <FileDrop onFile={start}/>
        {busy && <div className="mt-4"><ProgressBar value={progress}/></div>}
      </div>

      <div>{result && <ResultCard result={result}/>}</div>
    </div>
  )
}
