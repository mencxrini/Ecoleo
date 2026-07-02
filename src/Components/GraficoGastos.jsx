import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts'

const CORES = {
  'Alimentação': '#f5c518',
  'Transporte': '#e74c3c',
  'Moradia': '#2ecc71',
  'Lazer': '#9b59b6',
  'Saúde': '#e67e22',
  'Roupas': '#3498db',
  'Outros': '#95a5a6',
}

function GraficoGastos({ lancamentos }) {
  // transforma os lançamentos em dados pro gráfico
  const dados = Object.entries(
    lancamentos
      .filter((item) => item.tipo === 'Despesa')
      .reduce((acc, item) => {
        acc[item.categoria] = (acc[item.categoria] || 0) + item.valor
        return acc
      }, {})
  ).map(([name, valor]) => ({ name, valor }))

  if (dados.length === 0) {
    return (
      <div className="grafico-container">
        <h3>Gastos por Categoria</h3>
        <p className="grafico-vazio">Nenhuma despesa nesse mês ainda.</p>
      </div>
    )
  }

  return (
    <div className="grafico-container">
      <h3>Gastos por Categoria</h3>
      <PieChart width={400} height={300}>
        <Pie
          data={dados}
          dataKey="valor"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={100}
        >
          {dados.map((entry) => (
            <Cell key={entry.name} fill={CORES[entry.name] || '#888'} />
          ))}
        </Pie>
        <Tooltip
          formatter={(valor) => `R$ ${valor.toFixed(2)}`}
          contentStyle={{ background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: '8px' }}
          labelStyle={{ color: '#f5c518' }}
          itemStyle={{ color: '#e0e0e0' }}
        />
        <Legend />
      </PieChart>
    </div>
  )
}

export default GraficoGastos