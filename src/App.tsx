import { Route, Routes } from 'react-router'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import Home from './components/pages/Home'
import About from './components/pages/About'
import Contacts from './components/pages/Contacts'
import News from './components/pages/News'

function App() {

  return (
    <>
      <Header/>
      <Routes>
        <Route path='/*' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contacts' element={<Contacts/>}/>
        <Route path='/news/*' element={<News/>}/>
      </Routes>
      <Footer/>
    </>
  )
}

export default App
