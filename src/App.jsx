import { Routes, Route } from 'react-router-dom'
import Home from './Pages/home'
import Buy from './Pages/buy'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/buy" element={<Buy />} />
    </Routes>
  )
}

export default App
