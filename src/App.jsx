import { useState, useEffect } from 'react'
import { formatarValor } from './utils'
import Resumo from './Components/resumo'
import FormReceita from './Components/FormReceita'
import FormDespesa from './Components/FormDespesa'
import ListaLancamentos from './Components/ListaLancamentos'
import IndicadorGasto from './Components/IndicadorGasto'
import LeitorNota from './Components/LeitorNFe'
import './App.css'
import FiltroMes from './Components/FiltroMes'

function App({ gastosFixos = [] }) {   // ← recebe gastosFixos como prop

  const [lancamentos, setLancamentos] = useState(() => {
    const salvo = localStorage.getItem('lancamentos')
    return salvo ? JSON.parse(salvo) : []
  })

  useEffect(() => {
    localStorage.setItem('lancamentos', JSON.stringify(lancamentos))
  }, [lancamentos])

  const [mesFiltro, setMesFiltro] = useState(new Date().getMonth())
  const [anoFiltro, setAnoFiltro] = useState(new Date().getFullYear())

  // "pega só os lançamentos de Junho/2026"
const lancamentosFiltrados = lancamentos.filter((item) => {
  const data = new Date(item.data)        // converte a string de data pra objeto Date
  return (
    data.getMonth() === mesFiltro &&      // o mês bate?
    data.getFullYear() === anoFiltro      // e o ano bate?
  )
})

  function adicionarReceita(valor, descricao) {
    const novoLancamento = {
      id: Date.now(),
      tipo: 'Receita',
      valor: valor,
      descricao: descricao,
      categoria: '-',
      data: new Date().toISOString()
    }
    setLancamentos([...lancamentos, novoLancamento])
  }

  function adicionarDespesa(despesa) {
    const novoLancamento = {
      id: Date.now(),
      tipo: 'Despesa',
      valor: despesa.valor,
      descricao: despesa.descricao,
      categoria: despesa.categoria,
      data: new Date().toISOString()
    }
    setLancamentos([...lancamentos, novoLancamento])
  }

  function excluirLancamento(id) {
    setLancamentos(lancamentos.filter((item) => item.id !== id))
  }

  const totalReceitas = lancamentosFiltrados
    .filter((item) => item.tipo === 'Receita')
    .reduce((soma, item) => soma + item.valor, 0)

  // ← soma lançamentos de despesa + gastos fixos
  const totalDespesasLancamentos = lancamentosFiltrados
    .filter((item) => item.tipo === 'Despesa')
    .reduce((soma, item) => soma + item.valor, 0)

  const totalGastosFixos = gastosFixos
    .reduce((soma, g) => soma + g.valor, 0)

  const totalDespesas = totalDespesasLancamentos + totalGastosFixos

  const saldo = totalReceitas - totalDespesas

  // ← junta lançamentos normais com gastos fixos pra mostrar na lista
  const todosLancamentos = [
    ...lancamentosFiltrados,
    ...gastosFixos.map((g) => ({
      id: g.id,
      tipo: 'Despesa',
      descricao: g.nome,
      categoria: g.categoria,
      valor: g.valor,
      fixo: true 
    }))
  ]

  const gastosPorCategoria = todosLancamentos
    .filter((item) => item.tipo === 'Despesa')
    .reduce((acc, item) => {
      acc[item.categoria] = (acc[item.categoria] || 0) + item.valor
      return acc
    }, {})

  const maiorCategoria = Object.entries(gastosPorCategoria)
    .sort((a, b) => b[1] - a[1])[0]

    function adicionarItensNota(itens) {
    const novosLancamentos = itens.map((item) => ({
    id: Date.now() + Math.random(),
    tipo: 'Despesa',
    descricao: item.descricao,
    categoria: item.categoria,
    valor: item.valor,
    data: new Date().toISOString() 
  }))
  setLancamentos([...lancamentos, ...novosLancamentos])
}

 return (
    <div className="app">
      <FiltroMes mesFiltro={mesFiltro} anoFiltro={anoFiltro} setMesFiltro={setMesFiltro} setAnoFiltro={setAnoFiltro} />
      <Resumo totalReceitas={totalReceitas} totalDespesas={totalDespesas} saldo={saldo} />
      <div className="forms-container">
        <FormReceita onAdicionar={adicionarReceita} />
        <FormDespesa onAdicionar={adicionarDespesa} />
      </div>
      <ListaLancamentos lancamentos={todosLancamentos} onExcluir={excluirLancamento} />
      <IndicadorGasto maiorCategoria={maiorCategoria} />
      <LeitorNota onAdicionarItens={adicionarItensNota} />
    </div>
  )
}

export default App