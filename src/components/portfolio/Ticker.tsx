function Ticker() {
  return (
    <div className="ticker" aria-label="Responsive frontend development, React, TypeScript, dashboards, and API integration">
      <div className="ticker-track" aria-hidden="true">
        {Array.from({ length: 2 }, (_, index) => (
          <span className="ticker-set" key={index}>
            <span>RESPONSIVE FRONTENDS</span><i>✳</i>
            <span>REACT + TYPESCRIPT</span><i>✳</i>
            <span>DATA-DRIVEN DASHBOARDS</span><i>✳</i>
            <span>API INTEGRATION</span><i>✳</i>
          </span>
        ))}
      </div>
    </div>
  )
}

export default Ticker
