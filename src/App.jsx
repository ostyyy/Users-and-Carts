// import { useState } from 'react';
import {
    BrowserRouter as Router,
    NavLink,
    Link,
    Routes,
    Route,
} from 'react-router-dom';

import Carts from './components/carts/Carts';
import UserForm from './components/users/UserForm';
import HomePage from './components/HomePage/HomePage';
import Header from './components/Header/Header';

function App() {
    return (
        <Router>
            <Header></Header>
            <Routes>
                <Route path="/" element={<HomePage />} />

                <Route path="carts" element={<Carts />} />

                <Route path="users" element={<UserForm />} />
            </Routes>
        </Router>
    );
}

export default App;
