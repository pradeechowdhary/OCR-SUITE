import React, { useEffect, useState } from 'react'
import { fetchHistory } from '../lib/api.js'

export default function History(){
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchHistory().then(setItems).finally(()=>setLoading(false))
  }, [])

  if (loading) return <div className="card p-6">Loading history…</div>

  return (
    <div className="card p-6">
      <h3 className="text-lg font-semibold mb-4">Recent OCR Jobs</h3>
      <table className="w-full text-sm">
        <thead><tr><th className="text-left">When</th><th className="text-left">File</th><th>Lang</th><th>Millis</th><th className="text-left">Preview</th></tr></thead>
        <tbody>
          {items.map((x,i)=>(
            <tr key={i} className="border-t border-border">
              <td>{new Date(x.createdAt).toLocaleString()}</td>
              <td className="text-gray-600">{x.filename}</td>
              <td>{x.language}</td>
              <td>{x.millis}</td>
              <td className="truncate max-w-[420px]">{(x.text||'').slice(0,160)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
