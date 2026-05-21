
import { useState } from 'react'
import {QRCodeCanvas} from 'qrcode.react'

export default function QRGenerator(){
  const [text,setText]=useState('https://example.com')

  return(
    <div className='card'>
      <h2>QR Generator</h2>
      <input value={text} onChange={(e)=>setText(e.target.value)} />
      <div style={{marginTop:'20px'}}>
        <QRCodeCanvas value={text} size={180}/>
      </div>
    </div>
  )
}
