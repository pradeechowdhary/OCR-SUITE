import React, { useCallback, useRef, useState } from 'react'

export default function FileDrop({ onFile }){
  const ref = useRef(null)
  const [drag, setDrag] = useState(false)

  const onDrop = useCallback((e) => {
    e.preventDefault(); setDrag(false)
    const f = e.dataTransfer.files?.[0]
    if (f) onFile(f)
  }, [onFile])

  return (
    <div
      onDragOver={(e)=>{e.preventDefault(); setDrag(true)}}
      onDragLeave={(e)=>{e.preventDefault(); setDrag(false)}}
      onDrop={onDrop}
      onClick={()=>ref.current?.click()}
      className={`card p-10 text-center cursor-pointer ${drag ? 'border-2 border-sky' : ''}`}>
      <input type="file" ref={ref} className="hidden" onChange={e => e.target.files[0] && onFile(e.target.files[0])} />
      <div className="text-lg font-semibold">Drag & drop an image or click to upload</div>
      <div className="text-gray-500 mt-2">PNG, JPG. For PDFs, split pages to images (we can add auto-PDF later)</div>
    </div>
  )
}
