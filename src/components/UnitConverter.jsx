
import { useState } from 'react'

export default function UnitConverter(){
  const [km,setKm]=useState('')
  const miles = km ? (parseFloat(km)*0.621371).toFixed(2) : ''

  return(
    <div className='card'>
      <h2>KM → Miles Converter</h2>
      <input
        type='number'
        placeholder='Enter kilometers'
        value={km}
        onChange={(e)=>setKm(e.target.value)}
      />
      <p>{miles} Miles</p>
    </div>
  )
}
