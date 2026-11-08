import Comparativo from './pages/Comparativo';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import { BrowserRouter, Route, Routes } from 'react-router'
import BarradeNavegacao from './components/BarradeNavegacao';
import Lista from './pages/Lista';


export default function App() {
  return (
    <div className='container'>
      <BrowserRouter>
      <BarradeNavegacao/>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/comparativo' element={<Comparativo/>}/>
          <Route path='/listas' element={<Lista/>}/>
          <Route path='*' element={<NotFound/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  )
}
