import { useState } from 'react'

function LeitorNota({ onAdicionarItens }) {
  const [carregando, setCarregando] = useState(false)
  const [itensEncontrados, setItensEncontrados] = useState([])
  const [arquivo, setArquivo] = useState(null)
  const [erro, setErro] = useState('')

  async function analisarNota() {
    if (!arquivo) {
      alert('Selecione uma imagem primeiro!')
      return
    }

    setCarregando(true)
    setErro('')

    try {
      const base64 = await new Promise((resolve) => {
        const reader = new FileReader()
        reader.readAsDataURL(arquivo)
        reader.onload = () => resolve(reader.result.split(',')[1])
      })

      const resposta = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${import.meta.env.VITE_GEMINI_KEY}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{
              parts: [
                {
                  text: `Analise essa nota fiscal e retorne APENAS um JSON válido com os itens encontrados, sem nenhum texto adicional, sem markdown, sem explicação. 
                  Formato exato:
                  [{"descricao": "nome do item", "valor": 0.00, "categoria": "Alimentação"}]
                  Categorias disponíveis: Alimentação, Transporte, Moradia, Lazer, Saúde, Roupas, Outros.
                  Escolha a categoria mais adequada pra cada item.`
                },
                {
                  inline_data: {
                    mime_type: arquivo.type,
                    data: base64
                  }
                }
              ]
            }]
          })
        }
      )

      const dados = await resposta.json()

      if (!resposta.ok) {
        const mensagem = dados.error?.message || 'Erro desconhecido'

        if (resposta.status === 429) {
          throw new Error('Limite de requisições atingido. Aguarde 1 minuto e tente novamente.')
        } else if (resposta.status === 403) {
          throw new Error('API Key inválida ou sem permissão.')
        } else if (resposta.status === 404) {
          throw new Error('NOT FOUND')
        } else {
          throw new Error(`Erro da API: ${mensagem}`)
        }
      }

      const texto = dados.candidates[0].content.parts[0].text
      const itens = JSON.parse(texto)
      setItensEncontrados(itens)

    } catch (e) {
      setErro(e.message)
    } finally {
      setCarregando(false)
    }
  }

  function confirmarItens() {
    onAdicionarItens(itensEncontrados)
    setItensEncontrados([])
    setArquivo(null)
  }

  return (
    <div className="leitor-nota">
      <h3>📄 Analisar Nota Fiscal</h3>

      <label className="btn-escolher-arquivo">
        📎 {arquivo ? arquivo.name : 'Escolher Nota Fiscal'}
        <input
          type="file"
          accept="image/*"
          style={{ display: 'none' }}
          onChange={(e) => setArquivo(e.target.files[0])}
        />
      </label>

      <button onClick={analisarNota} disabled={carregando}>
        {carregando ? 'Analisando...' : 'Analisar Nota'}
      </button>

      {erro && (
        <p style={{ color: '#e74c3c', marginTop: '8px', fontSize: '0.9rem' }}>
          ⚠️ {erro}
        </p>
      )}

      {itensEncontrados.length > 0 && (
        <div className="itens-encontrados">
          <h4>Itens encontrados:</h4>
          {itensEncontrados.map((item, index) => (
            <div key={index} className="item-nota">
              <span>{item.descricao}</span>
              <span>{item.categoria}</span>
              <span>R$ {item.valor.toFixed(2)}</span>
            </div>
          ))}
          <button onClick={confirmarItens}>
            ✅ Adicionar ao Dashboard
          </button>
        </div>
      )}
    </div>
  )
}

export default LeitorNota