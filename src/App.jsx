import './App.css'
import { Route, Routes } from 'react-router-dom';
import Products from './pages/Products';
import ContactUs from './pages/ContactUs';
import Welcome from './pages/Welcome';
import Header from './component/Header';
import ProductDetails from './pages/ProductDetails';
function App() {

  return (
    <div>
      <Header/>
      <div style={{margin: "30px 0px"}}>
      <Routes>
        <Route path={"/"} element={<Welcome />} />
        <Route path={"/products"} element={<Products />} />
        <Route path={"/products/:productId"} element={<ProductDetails />} />
        <Route path={"/contact-us"} element={<ContactUs />} />
      </Routes>
      </div>
    </div>
  )
}

export default App
