const API_BASE = (import.meta.env.VITE_API_BASE || 'http://localhost:8080').replace(/\/$/,'')

export async function uploadImage(file, lang='eng', onProgress){
  const form = new FormData()
  form.append('file', file)
  form.append('lang', lang)

  const xhr = new XMLHttpRequest()
  const url = `${API_BASE}/ocr`
  return await new Promise((resolve, reject) => {
    xhr.open('POST', url, true)
    xhr.upload.onprogress = (e) => { if (e.lengthComputable && onProgress) onProgress(Math.round(e.loaded*100/e.total)) }
    xhr.onload = () => {
      try { resolve(JSON.parse(xhr.responseText)) }
      catch (e) { reject(e) }
    }
    xhr.onerror = reject
    xhr.send(form)
  })
}

export async function fetchHistory(){
  const r = await fetch(`${API_BASE}/history?limit=50`)
  if(!r.ok) throw new Error('Failed history')
  return await r.json()
}
