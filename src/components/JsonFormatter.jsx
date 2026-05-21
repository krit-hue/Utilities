
import { useState } from 'react'

export default function JsonFormatter(){
  const [input,setInput]=useState('')
  const [output,setOutput]=useState('')

  const format=()=>{
    try{
      setOutput(JSON.stringify(JSON.parse(input),null,2))
    }catch{
      setOutput('Invalid JSON')
    }
  }

  return(
    <div className='card'>
      <h2>JSON Formatter</h2>
      <textarea rows='6' onChange={(e)=>setInput(e.target.value)} />
      <button onClick={format}>Format</button>
      <pre>{output}</pre>
    </div>
  )
}
