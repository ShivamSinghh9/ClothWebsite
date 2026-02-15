import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import Section2 from './components/Section2'
import Section3parent from './components/Section3parent'
import About from './pages/About'

const App = () => {
  return (
    <div>
      <Navbar />
      <Home />
      <Section2 />
      <Section3parent />
      <Routes>
        <Route path='/about' element={ <About /> } />
      </Routes>
    </div>
  )
}

export default App