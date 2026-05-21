
import { useState } from 'react'

const translations={
  Spanish:'Hola Mundo',
  French:'Bonjour le monde',
  German:'Hallo Welt',
  Hindi:'नमस्ते दुनिया',
  Japanese:'こんにちは世界',
  Nepali:'नमस्ते संसार'
}

export default function LanguageTranslator(){
  const [lang,setLang]=useState('Spanish')

  return(
    <div className='card'>
      <h2>Language Translator</h2>
      <select onChange={(e)=>setLang(e.target.value)}>
        {Object.keys(translations).map(l=>(
          <option key={l}>{l}</option>
        ))}
      </select>

      <p style={{marginTop:'20px'}}>
        {translations[lang]}
      </p>
    </div>
  )
}
