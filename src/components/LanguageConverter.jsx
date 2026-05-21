import { useState } from 'react'

const translations = {
  Spanish: 'Hola Mundo',
  French: 'Bonjour le monde',
  German: 'Hallo Welt',
  Hindi: 'नमस्ते दुनिया',
  Japanese: 'こんにちは世界',
  Chinese: '你好，世界',
  Nepali: 'नमस्ते संसार'
}

export default function LanguageConverter() {
  const [language, setLanguage] = useState('Spanish')

  return (
    <div className="bg-white rounded-3xl shadow-lg p-6">
      <h2 className="text-3xl font-bold mb-4">Language Converter</h2>

      <select
        className="border p-3 rounded-xl mb-4 w-full"
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
      >
        {Object.keys(translations).map((lang) => (
          <option key={lang}>{lang}</option>
        ))}
      </select>

      <div className="bg-gray-100 p-4 rounded-xl">
        <p className="font-semibold mb-2">Translation:</p>
        <p>{translations[language]}</p>
      </div>
    </div>
  )
}
