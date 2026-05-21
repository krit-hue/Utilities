
import { useState } from 'react'
import imageCompression from 'browser-image-compression'

export default function ImageCompressor(){
  const [url,setUrl]=useState(null)

  const handleImage = async (e)=>{
    const file=e.target.files[0]
    if(!file) return

    const compressed = await imageCompression(file,{
      maxSizeMB:0.3,
      maxWidthOrHeight:1200,
      useWebWorker:true
    })

    setUrl(URL.createObjectURL(compressed))
  }

  return(
    <div className='card'>
      <h2>Image Compressor</h2>
      <input type='file' onChange={handleImage}/>
      {url && (
        <a className='download' href={url} download='compressed.jpg'>
          <button>Download</button>
        </a>
      )}
    </div>
  )
}
