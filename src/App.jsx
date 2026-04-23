import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [cep, setCep] = useState("");
  const [dados, setDados] = useState(null);

  useEffect(() => {
    fetch(`https://viacep.com.br/ws/${cep}/json/`)
      .then(res => res.json())
      .then(json => {
        setDados(json)
      })
  }, [cep]) 

  function limparPesquisa(){
    setCep("")
    setDados(null)
  }

  return (
    <>
      <div>
        <h1>Buscador de CEP</h1>

        <input
        type="text"
        className="input"
        placeholder="Digite seu cep aqui..."
        value={cep}
        onChange={(e) => setCep(e.target.value)}
        />

          <button
            onClick={limparPesquisa}
            className="button"
          >
            Limpar pesquisar
          </button>

        {dados && ( // se tiver dados o código após o && será renderizado
          <div>
            <p>Rua: {dados.logradouro}</p>
            <p>Bairro: {dados.bairro}</p>
            <p>Cidade: {dados.localidade}</p>
            <p>Estado: {dados.uf}</p>
          </div>
        )}
      </div>
    </>
  )
}

export default App
