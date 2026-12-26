import { lazy } from 'react';
import Home from '../Pages/Home'
import { Route, Routes } from 'react-router-dom'
import Login from '../Pages/login';
import Register from '../Pages/login';
import Products from '../Pages/Products';
import ProductDetail from '../Pages/ProductDetail';
import Profile from '../Pages/Profile';
import AddToCart from '../Pages/AddToCart';
import Order from '../Pages/Order';
// import PageNotFound from '../Pages/PageNotFound'
// import AddToCart from '../Pages/AddToCart';
// import About from '../Pages/About';
// import Footer from '../Pages/Footer';
// import { Contact } from '../Pages/Contact';
// import TshirtDesignEditor from '../Pages/TshirtDesignEditor';
// import Custom from '../Pages/Custom';

const Mainroutes = () => {
    return (
        <div>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/Login" element={<Login />} />
                <Route path="/Register" element={<Register />} />
                <Route path="/products" element={<Products/>} /> 
                <Route path="/products/:slug" element={<ProductDetail />} />
                <Route path="/profile" element={<Profile />}/> 
                <Route path="/addtocart" element={<AddToCart />}/> 
                <Route path="/order" element={<Order />} />
                    {/*<Route path="/product/:id" element={<ProductDetails product={product} />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/footer" element={<Footer />} />
                    <Route path="/desgin" element={<TshirtDesignEditor />} />
                    <Route path="/f" element={<Custom />} />

                <Route path="/*" element={<PageNotFound />} /> */}
            </Routes>
        </div>
    )
}

export default Mainroutes