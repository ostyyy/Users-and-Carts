import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Header from './components/Header/Header';
import Menu from './components/Menu/Menu';
import CartsList from './components/carts/CartsList';
import CartProducts from './components/carts/CartProducts';
import UsersList from './components/users/UsersList';
import HomePage from './components/HomePage/HomePage';
import Footer from './components/Footer/Footer';
import NotFound from './components/NotFound/NotFound';

import Box from '@mui/material/Box';
import UserForm from './components/users/UserForm';

function App() {
    return (
        <Router>
            <Box
                sx={{
                    minHeight: '100vh',
                    display: 'flex',
                    flexDirection: 'column',
                }}
            >
                <Box
                    sx={{
                        position: 'sticky',
                        top: 0,
                        zIndex: (theme) => theme.zIndex.appBar,
                    }}
                >
                    <Header />
                    <Menu />
                </Box>

                <Box
                    sx={{
                        flex: 1,
                        width: '100%',
                        maxWidth: 1100,
                        mx: 'auto',
                        px: 2,
                        py: 3,
                    }}
                >
                    <Routes>
                        <Route path="/" element={<HomePage />} />

                        <Route path="/carts" element={<CartsList />} />
                        <Route
                            path="/carts/:cartId"
                            element={<CartProducts />}
                        />
                        <Route path="/users" element={<UsersList />} />
                        <Route
                            path="/users/:userId"
                            element={<CartProducts />}
                        />
                        <Route
                            path="/users/:userId/edit"
                            element={<UserForm />}
                        />
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </Box>

                <Footer />
            </Box>
        </Router>
    );
}

export default App;
