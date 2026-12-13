// import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Header from './components/Header/Header';
import Menu from './components/Menu/Menu';
import CartsList from './components/carts/CartsList';
import Carts from './components/carts/Carts';
import UsersList from './components/users/UsersList';
import HomePage from './components/HomePage/HomePage';
import Footer from './components/Footer/Footer';
import NotFound from './components/NotFound/NotFound';

function App() {
    return (
        <Router>
            <Header />
            <Menu />
            <Routes>
                <Route path="/" element={<HomePage />} />

                <Route path="/carts" element={<CartsList />} />
                <Route path="/carts/:cartId" element={<Carts />} />
                <Route path="/users" element={<UsersList />} />
                <Route path="/users/:userId" element={<Carts />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
            <Footer />
        </Router>
    );
}

export default App;
