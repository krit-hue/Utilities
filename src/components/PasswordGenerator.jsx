
import { useState } from 'react'

export default function PasswordGenerator(){
  const [password,setPassword]=useState('')

  const generate=()=>{
    const chars='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%'
    let p=''
    for(let i=0;i<16;i++){
      p += chars.charAt(Math.floor(Math.random()*chars.length))
    }
    setPassword(p)
  }

  return(
    <div className='card'>
      <h2>Password Generator</h2>
      <button onClick={generate}>Generate</button>
      <p>{password}</p>
    </div>
  )
}
