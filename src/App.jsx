import './App.css'
import { Route, Routes } from 'react-router-dom';
import Welcome from './component/welcome';
import Products from './component/Products';
import ContactUs from './component/ContactUs';
function App() {

  return (
    <div>
      <Routes>
        <Route path={"/"} element={<Welcome />} />
        <Route path={"/product"} element={<Products />} />
        <Route path={"/contact-us"} element={<ContactUs />} />
      </Routes>
    </div>
  )
}

export default App
