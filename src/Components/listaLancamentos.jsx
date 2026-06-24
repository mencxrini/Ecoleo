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
  return (
    <div className="lista-lancamentos">
      <h3>Histórico de Movimentações</h3>

      {lancamentos.map((item) => (
        <div key={item.id} className="card-lancamento">

          <span className="icone">{icones[item.categoria]}</span>

          <div className="info">
            <strong>{item.descricao}</strong>
            <span>{item.categoria}</span>
          </div>

          <strong>{formatarValor(item.valor)}</strong>

          <button onClick={() => {
            const confirmou = confirm('Tem certeza que deseja excluir?')
            if (!confirmou) return
            onExcluir(item.id)
          }}>✕</button>

        </div>
      ))}
    </div>
  )
}

export default ListaLancamentos