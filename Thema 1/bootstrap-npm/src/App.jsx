import './App.css'

function App() {
  return (
    <div className="container mt-4">
      <div className="row">

        {/* Eerste card */}
        <div className="col-6">
          <div className="card">
            <div className="card-header">
              Lorem ipsum dolor sit amet
            </div>
            <div className="card-body">
              <p className="card-text">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Vitae commodi tempora voluptates aut maiores inventore
                suscipit quasi reiciendis, quidem ipsa et accusantium
                aliquid nihil placeat doloremque cupiditate esse ab odio?
              </p>
            </div>
          </div>
        </div>

        {/* Tweede card */}
        <div className="col-6">
          <div className="card">
            <div className="card-header">
              Lorem ipsum dolor sit amet
            </div>
            <div className="card-body">
              <p className="card-text">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Vitae commodi tempora voluptates aut maiores inventore
                suscipit quasi reiciendis, quidem ipsa et accusantium
                aliquid nihil placeat doloremque cupiditate esse ab odio?
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default App