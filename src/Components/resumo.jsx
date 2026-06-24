import { formatarValor } from '../utils'

function Resumo({ totalReceitas, totalDespesas, saldo }) {
  return (
    <div className="resumo-container">
      <div className="card-saldo">
        <span>Saldo Atual</span>
        <h2>{formatarValor(saldo)}</h2>
      </div>
      <div className="resumo-lateral">
        <div className="card-resumo receita">
          <span>Total de Receitas</span>
          <strong>{formatarValor(totalReceitas)}</strong>
        </div>
        <div className="card-resumo despesa">
          <span>Total de Despesas</span>
          <strong>{formatarValor(totalDespesas)}</strong>
        </div>
      </div>
    </div>
  )
}

export default Resumo