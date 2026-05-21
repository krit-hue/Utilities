import LanguageConverter from './components/LanguageConverter'

const tools = [
  'Image to PDF',
  'PDF Compressor',
  'Image Resizer',
  'QR Generator',
  'Password Generator',
  'Unit Converter',
  'Text Utilities',
  'JSON Formatter',
  'Base64 Encoder',
  'Language Converter'
]

export default function App() {
  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold mb-4">Daily Utilities Hub</h1>
        <p className="text-gray-600 mb-8">
          Browser-based utilities deployable on GitHub Pages.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {tools.map((tool, i) => (
            <div key={i} className="bg-white rounded-3xl shadow-lg p-6">
              <h2 className="text-2xl font-semibold mb-3">{tool}</h2>
              <button className="bg-black text-white px-4 py-2 rounded-xl">
                Open Tool
              </button>
            </div>
          ))}
        </div>

        <LanguageConverter />
      </div>
    </div>
  )
}
