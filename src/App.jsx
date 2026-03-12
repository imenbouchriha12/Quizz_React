import './App.css'
import NavBar from './NavBar'
import Home from './pages/Home'
import AddQuizz from './pages/AddQuizz'
import Quizz from './pages/Quizz'
import 'bootstrap/dist/css/bootstrap.min.css'
import { Route, Routes } from 'react-router-dom'
function App() {

  return (
   <>
      <NavBar/>

      <Routes>
        <Route path='/' element={<Home/>} /> 
        <Route path='/quizz/add' element={<AddQuizz/>} /> 
        <Route path='/quizz' element={<Quizz/>} /> 
        <Route path='/Home' element={<Home/>} /> 

      </Routes>
      </>
  )
}

export default App
