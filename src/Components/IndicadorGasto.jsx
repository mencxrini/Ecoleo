import { formatarValor } from '../utils'

function IndicadorGasto({ maiorCategoria }) {
  return (
    <div className="indicador">
      {maiorCategoria ? (
        <div>
          <p>Maior gasto: {maiorCategoria[0]}</p>
          <p>Valor: {formatarValor(maiorCategoria[1])}</p>
        </div>
      ) : (
        <p>Nenhuma despesa ainda.</p>
      )}
    </div>
  )
}

export default IndicadorGasto