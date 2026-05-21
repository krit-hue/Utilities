
import ImageCompressor from './components/ImageCompressor'
import QRGenerator from './components/QRGenerator'
import PasswordGenerator from './components/PasswordGenerator'
import JsonFormatter from './components/JsonFormatter'
import LanguageTranslator from './components/LanguageTranslator'
import UnitConverter from './components/UnitConverter'
import TextUtilities from './components/TextUtilities'

export default function App(){
  return(
    <div className="container">
      <h1>Daily Utilities Platform</h1>
      <p>Fully browser-based utilities deployable on GitHub Pages.</p>

      <div className="grid">
        <ImageCompressor />
        <QRGenerator />
        <PasswordGenerator />
        <JsonFormatter />
        <LanguageTranslator />
        <UnitConverter />
        <TextUtilities />
      </div>
    </div>
  )
}
