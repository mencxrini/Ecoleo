import { useEffect } from 'react'

function Toast({ mensagem, tipo, onFechar }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFechar()
    }, 3000)

    return () => clearTimeout(timer)
  }, [mensagem])

  if (!mensagem) return null

  return (
    <div className={`toast toast-${tipo}`}>
      <span>{mensagem}</span>
      <button onClick={onFechar}>✕</button>
    </div>
  )
}

export default Toast