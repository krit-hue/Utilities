
import { useState } from 'react'

export default function TextUtilities(){
  const [text,setText]=useState('')

  return(
    <div className='card'>
      <h2>Text Utilities</h2>

      <textarea
        rows='5'
        value={text}
        onChange={(e)=>setText(e.target.value)}
      />

      <p>Characters: {text.length}</p>
      <p>Words: {text.trim() ? text.trim().split(/\s+/).length : 0}</p>

      <button onClick={()=>setText(text.toUpperCase())}>
        UPPERCASE
      </button>
    </div>
  )
}
