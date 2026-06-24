import { useState } from 'react'

function FormReceita({ onAdicionar }) {
  const [valor, setValor] = useState('')
  const [descricao, setDescricao] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    onAdicionar(Number(valor), descricao)
    console.log('Valor:', valor)
    console.log('Descrição:', descricao)
    setValor('')
    setDescricao('')
  }

  function handleSubmit(e) {
  e.preventDefault()
  
  if (Number(valor) <= 0) {
    alert('O valor precisa ser maior que zero!')
    return  // ← para a função, não executa o resto
  }

  if (descricao.trim() === '') {
    alert('A descrição não pode ser vazia!')
    return
  }

  onAdicionar(Number(valor), descricao)
  setValor('')
  setDescricao('')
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
        placeholder="Descrição da receita"
        value={descricao}
        onChange={(e) => setDescricao(e.target.value)}
      />
      <button type="submit">Adicionar Receita</button>
    </form>
  )
}

export default FormReceita