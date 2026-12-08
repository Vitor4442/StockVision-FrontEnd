import './App.css'
import heroImage from './assets/hero.png'

function App() {
  return (
    <main className="app-shell">
      <img className="brand-mark" src={heroImage} alt="" />
      <p className="eyebrow">StockVision</p>
      <h1>Base do produto pronta para evoluir.</h1>
      <p className="description">
        O projeto está configurado e pronto para receber as próximas telas.
      </p>
    </main>
  )
}

export default App
