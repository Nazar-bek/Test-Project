import { useState, useMemo, useContext } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./auth/pages/Login";
import Register from "./auth/pages/Register";
import AuthLayout from "./auth/AuthLayout";
import Home from "./root/pages/Home";
import RootLayout from "./root/RootLayout";
import AuthProvider, { AuthContext } from "./context/AuthContext";
import About from "./root/pages/About";
import Contact from "./root/pages/Contact";
import "./index.css"
import ProtectedRoute from "./root/ProtectedRoute";
import Cards from "./root/pages/Cards";
import ProductSlug from "./root/pages/slug";
import Favorites from "./root/pages/Favorites";
import Basket from "./root/pages/Basket";
import Pricing from "./root/pages/Pricing";



function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>
        <Route element={<ProtectedRoute/>}>
          <Route element={<RootLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/products/:slug" element={<ProductSlug/>}/>
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/cards" element={<Cards/>}/>
            <Route path="/favorites" element={<Favorites/>}/>
            <Route path="/basket" element={<Basket/>}/>
            <Route path="/pricing" element={<Pricing/>}/>
          </Route>
        </Route>
        <Route
          path="*"
          element={
            <div className="flex items-center justify-center h-screen">
              <h1 className="text-red-500 font-bold text-6xl">404</h1>
            </div>
          }
        />
      </Routes>
    </AuthProvider>
  );
}

export default App;
