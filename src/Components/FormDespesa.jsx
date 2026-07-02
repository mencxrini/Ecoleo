import { useState } from 'react'

function FormDespesa({ onAdicionar, onToast }) {
  const [valor, setValor] = useState('')
  const [descricao, setDescricao] = useState('')
  const [categoria, setCategoria] = useState('Alimentação')

  function handleSubmit(e) {
    e.preventDefault()

    if (Number(valor) <= 0) {
      onToast('O valor precisa ser maior que zero!', 'erro')
      return
    }

    if (descricao.trim() === '') {
      onToast('A descrição não pode ser vazia!', 'erro')
      return
    }

    onAdicionar({
      valor: Number(valor),
      descricao: descricao,
      categoria: categoria
    })
    setValor('')
    setDescricao('')
    setCategoria('Alimentação')
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="valor">Valor:</label>
      <input
        type="number"
        id="valor"
        placeholder="R$ 0,00"
        value={valor}
        onChange={(e) => setValor(e.target.value)}
      />
      <label htmlFor="descricao">Descrição:</label>
      <input
        type="text"
        id="descricao"
        placeholder="Descrição da despesa"
        value={descricao}
        onChange={(e) => setDescricao(e.target.value)}
      />
      <label htmlFor="categoria">Categoria:</label>
      <select
        id="categoria"
        value={categoria}
        onChange={(e) => setCategoria(e.target.value)}
      >
        <option value="Alimentação">Alimentação</option>
        <option value="Transporte">Transporte</option>
        <option value="Moradia">Moradia</option>
        <option value="Lazer">Lazer</option>
        <option value="Saúde">Saúde</option>
        <option value="Roupas">Roupas</option>
        <option value="Outros">Outros</option>
      </select>
      <button type="submit">Adicionar Despesa</button>
    </form>
  )
}

export default FormDespesa