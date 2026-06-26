const meses = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril',
  'Maio', 'Junho', 'Julho', 'Agosto',
  'Setembro', 'Outubro', 'Novembro', 'Dezembro'
]

function FiltroMes({ mesFiltro, anoFiltro, setMesFiltro, setAnoFiltro }) {

  function mesAnterior() {
    if (mesFiltro === 0) {
      setMesFiltro(11)
      setAnoFiltro(anoFiltro - 1)
    } else {
      setMesFiltro(mesFiltro - 1)
    }
  }

  function proximoMes() {
    if (mesFiltro === 11) {
      setMesFiltro(0)
      setAnoFiltro(anoFiltro + 1)
    } else {
      setMesFiltro(mesFiltro + 1)
    }
  }

  return (
    <div className="filtro-mes">
      <button className="filtro-mes-btn" onClick={mesAnterior}>←</button>
      <span className="filtro-mes-label">{meses[mesFiltro]} {anoFiltro}</span>
      <button className="filtro-mes-btn" onClick={proximoMes}>→</button>
    </div>
  )
}

export default FiltroMes