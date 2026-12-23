import { BrowserRouter,Routes, Route } from 'react-router-dom'
import Navbar from './Components/Navabr'
import Footer from './Components/Footer'
import Home from './Pages/Home'
import About from './Pages/About'
import Match from './Pages/Match'
import Team from './Pages/Team'
import Highlight from './Pages/Highlight'
import Event from './Pages/Event'
import Contact from './Pages/Contact'


import './App.css'

function App() {


  return (
    <>
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/match" element={<Match />} />
        <Route path="/team" element={<Team />} />
        <Route path="/highlight" element={<Highlight />} />
        <Route path="/event" element={<Event />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </BrowserRouter>
    </>
  )
}

export default App
