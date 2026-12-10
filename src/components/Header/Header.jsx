import React from 'react';
import { NavLink } from 'react-router-dom';

function Header() {
    return (
        <header className="header">
            <nav>
                <ul>
                    <li>
                        <NavLink
                            to="/"
                            className={({ isActive }) =>
                                isActive ? 'active' : ''
                            }
                        >
                            Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/carts"
                            className={({ isActive }) =>
                                isActive ? 'active' : ''
                            }
                        >
                            Carts
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/users"
                            className={({ isActive }) =>
                                isActive ? 'active' : ''
                            }
                        >
                            Users
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </header>
    );
}

export default Header;
