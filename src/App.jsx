import './App.css'
import { Routes, Route } from 'react-router-dom'
import { Home } from './pages/Home'

import AppLayOut from './components/AppLayOut';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Country } from './pages/Country';
import ErrorPage from './pages/ErrorPage';
import CountryDetail from './pages/CountryDetail';


// const router=createBrowserRouter([
//   {
//     path:'/',
//     element:<Home />
//   }
// ])

function App() {
  return (
    <div>
      <Routes>
        <Route path='*' element={<ErrorPage />} />
        <Route path='/' element={<AppLayOut />} >
          <Route index element={<Home />} />
          <Route path='about' element={<About />} />
          <Route path='contact' element={<Contact />} />
          <Route path='country' element={<Country />} />
          <Route path='country/:countryName' element={<CountryDetail />} />
    
        </Route>

      </Routes>


    </div>
  )
}
export default App;