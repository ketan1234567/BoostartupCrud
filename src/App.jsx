import './App.css'
import { Form } from './Component/Form'
import { List } from './Component/List'

function App() {
  return (
    <div className="dashboard-container">
      {/* Left Side: Form (e.g., "Add New Member") */}
      <div className="sidebar-section">
        <Form />
      </div>

      {/* Right Side: List (e.g., "Team Members") */}
      <div className="main-section">
        <List />
      </div>
    </div>
  )
}

export default App