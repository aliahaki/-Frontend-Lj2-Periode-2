import './App.scss'

function App() {
  return (
    <div className="container mt-5">
      <div className="row">
        {/* Primary kleur */}
        <div className="col-6">
          <button className="btn btn-primary w-100 text-white">
            Primary color is #9b59b6
          </button>
        </div>
        {/* Secondary kleur */}
        <div className="col-6">
          <button className="btn btn-secondary w-100 text-white">
            Secondary color is #1abc9c
          </button>
        </div>
      </div>
    </div>
  )
}

export default App