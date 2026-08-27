import { useState, useEffect } from 'react'
import axios from 'axios'

function App() {
  const [vagas, setVagas] = useState([])

  useEffect(() => {
    axios.get('http://localhost:3000/vagas')
      .then(resposta => setVagas(resposta.data))
      .catch(erro => console.error("Erro ao carregar os dados:", erro))
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Cabeçalho */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            Painel de Vagas
          </h1>
          <p className="mt-4 text-xl text-gray-500">
            Últimas oportunidades coletadas do Hacker News
          </p>
        </div>

        {/* Grid de Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {vagas.map(vaga => (
            <div 
              key={vaga.id} 
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex flex-col"
            >
              <div className="p-6 flex-grow">
                <div className="uppercase tracking-wide text-sm text-indigo-600 font-bold mb-2">
                  {vaga.empresa}
                </div>
                <h2 className="text-xl font-semibold text-gray-900 leading-tight mb-4">
                  {vaga.titulo}
                </h2>
                <div className="inline-block bg-gray-100 rounded-full px-3 py-1 text-xs font-semibold text-gray-600">
                  ID: {vaga.id}
                </div>
              </div>
              
              <div className="px-6 pb-6 mt-auto">
                <a 
                  href={vaga.link} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="block w-full text-center bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200"
                >
                  Ver Oportunidade
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
  
}

export default App