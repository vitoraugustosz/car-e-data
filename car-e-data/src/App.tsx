import Comparativo from './pages/Comparativo';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import { BrowserRouter, Route, Outlet, Routes } from 'react-router'
import Lista from './pages/Lista';
import NavComLogo from './components/NavComLogo';
import ModeloInfo from './pages/ModeloInfo';
import MinhasListas from './pages/MinhasListas';
import ListasProvider from './contexts/ListasProvider';


function LayoutComBarra() {
  return (
    <>
      <NavComLogo />
      <Outlet />
    </>
  );
}

 function App() {
  return (
     
      <BrowserRouter>
       {/*<ListasProvider> precisamos usar localStorage aqui*/}
        <Routes>
          <Route path='/' element={<Home/>}/>

          <Route element={<LayoutComBarra />}>
            <Route path='/modelo/:modeloId' element={<ModeloInfo/>}/>
            <Route path='/comparativo' element={<Comparativo/>}/>
            <Route path='/listas' element={<MinhasListas/>}/>
            <Route path='/listas/:listaId' element={<Lista/>}/>
            <Route path='*' element={<NotFound/>}/>
          </Route>
        </Routes>
      </BrowserRouter>
  )
}
export default App