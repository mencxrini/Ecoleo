import { useState } from 'react'
import { formatarValor } from '../utils'

const icones = {
  'Alimentação': '🍔',
  'Transporte': '🚗',
  'Moradia': '🏠',
  'Lazer': '🎮',
  'Saúde': '❤️',
  'Roupas': '👕',
  'Outros': '📦',
  '-': '💰'
}

function ListaLancamentos({ lancamentos, onExcluir }) {
  const [confirmarId, setConfirmarId] = useState(null)

  function handleExcluir(id) {
    onExcluir(id)
    setConfirmarId(null)
  }

  if (lancamentos.length === 0) {
    return (
      <div className="lista-lancamentos">
        <h3>Histórico de Movimentações</h3>
        <p className="lista-vazia">Nenhum lançamento nesse mês ainda.</p>
      </div>
    )
  }

  return (
    <div className="lista-lancamentos">
      <h3>Histórico de Movimentações</h3>

      {confirmarId && (
        <div className="modal-confirmar">
          <p>Tem certeza que deseja excluir?</p>
          <div className="modal-botoes">
            <button className="btn-cancelar" onClick={() => setConfirmarId(null)}>
              Cancelar
            </button>
            <button className="btn-confirmar" onClick={() => handleExcluir(confirmarId)}>
              Excluir
            </button>
          </div>
        </div>
      )}

      {lancamentos.map((item) => (
        <div key={item.id} className="card-lancamento">
          <span className="icone">{icones[item.categoria]}</span>
          <div className="info">
            <strong>{item.descricao}</strong>
            <span>{item.categoria}</span>
          </div>
          <strong>{formatarValor(item.valor)}</strong>
          <button onClick={() => setConfirmarId(item.id)}>✕</button>
        </div>
      ))}
    </div>
  )
}

export default ListaLancamentos