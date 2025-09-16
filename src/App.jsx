import Nav from './components/Navigation/Nav'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Contact from './Pages/Contact'
import AboutButton from './components/Button/AboutButton'


const App = () => {
  return (
    <div>
   
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<AboutButton />} />
        </Routes>
  
    </div>
  )
}

export default App