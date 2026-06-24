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
}

function GastosFixos({ gastosFixos, onAdicionar, onExcluir }) {
  const [nome, setNome] = useState('')
  const [valor, setValor] = useState('')
  const [categoria, setCategoria] = useState('Alimentação')
  const [tipo, setTipo] = useState('fixo')
  const [parcelas, setParcelas] = useState('')
  const [parcelaAtual, setParcelaAtual] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    if (Number(valor) <= 0) {
      alert('O valor precisa ser maior que zero!')
      return
    }
    if (nome.trim() === '') {
      alert('O nome não pode ser vazio!')
      return
    }
    if (tipo === 'parcelado' && (!parcelas || !parcelaAtual)) {
      alert('Preencha o número de parcelas!')
      return
    }

    // ← AQUI: divide o valor total pelo número de parcelas
    const valorFinal = tipo === 'parcelado'
      ? Number(valor) / Number(parcelas)
      : Number(valor)

    onAdicionar({
      nome,
      valor: valorFinal,
      valorTotal: Number(valor),
      categoria,
      tipo,
      parcelas: tipo === 'parcelado' ? Number(parcelas) : null,
      parcelaAtual: tipo === 'parcelado' ? Number(parcelaAtual) : null,
    })

    setNome('')
    setValor('')
    setCategoria('Alimentação')
    setTipo('fixo')
    setParcelas('')
    setParcelaAtual('')
  }

  const totalFixo = gastosFixos.reduce((soma, g) => soma + g.valor, 0)

  return (
    <div className="app">
      <div className="card-saldo" style={{ marginBottom: '24px' }}>
        <span>Total Mensal Comprometido</span>
        <h2>{formatarValor(totalFixo)}</h2>
      </div>

      <form onSubmit={handleSubmit}>
        <h3>Novo Gasto Fixo</h3>

        <label>Nome</label>
        <input
          type="text"
          placeholder="Ex: Netflix, Aluguel..."
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />

        <label>Valor Total</label>
        <input
          type="number"
          placeholder="0,00"
          value={valor}
          onChange={(e) => setValor(e.target.value)}
        />

        <label>Categoria</label>
        <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
          <option value="Alimentação">Alimentação</option>
          <option value="Transporte">Transporte</option>
          <option value="Moradia">Moradia</option>
          <option value="Lazer">Lazer</option>
          <option value="Saúde">Saúde</option>
          <option value="Roupas">Roupas</option>
          <option value="Outros">Outros</option>
        </select>

        <label>Tipo</label>
        <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
          <option value="fixo">Fixo mensal</option>
          <option value="parcelado">Parcelado</option>
        </select>

        {tipo === 'parcelado' && (
          <>
            <label>Parcela Atual</label>
            <input
              type="number"
              placeholder="Ex: 1"
              value={parcelaAtual}
              onChange={(e) => setParcelaAtual(e.target.value)}
            />
            <label>Total de Parcelas</label>
            <input
              type="number"
              placeholder="Ex: 12"
              value={parcelas}
              onChange={(e) => setParcelas(e.target.value)}
            />
          </>
        )}

        <button type="submit">Adicionar Gasto Fixo</button>
      </form>

      <div className="lista-lancamentos" style={{ marginTop: '24px' }}>
        <h3>Gastos Fixos Cadastrados</h3>
        {gastosFixos.length === 0 ? (
          <p className="lista-vazia">Nenhum gasto fixo cadastrado ainda.</p>
        ) : (
          gastosFixos.map((g) => (
            <div key={g.id} className="card-lancamento">
              <span className="icone">{icones[g.categoria]}</span>
              <div className="info">
                <strong>{g.nome}</strong>
                <span>
                  {g.tipo === 'parcelado'
                    ? `${g.categoria} — Parcela ${g.parcelaAtual}/${g.parcelas} — ${formatarValor(g.valor)}/mês`
                    : `${g.categoria} — Fixo mensal`}
                </span>
              </div>
              <strong>{formatarValor(g.valor)}</strong>
              <button onClick={() => {
                if (confirm('Excluir este gasto fixo?')) onExcluir(g.id)
              }}>✕</button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default GastosFixos