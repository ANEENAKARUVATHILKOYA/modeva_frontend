import { Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Newsletter  from "./components/Newsletter/Newsletter";
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Order";

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/products" element={<Products />} />
        <Route path= "/cart"  element={<Cart/>} />
        <Route path= "/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/Checkout" element={<Checkout/>} />
        <Route path="/orders"   element={<Orders/>} />
      </Routes>
      
      <Newsletter/>
      <Footer/>
    </>
  );
}

export default App;


