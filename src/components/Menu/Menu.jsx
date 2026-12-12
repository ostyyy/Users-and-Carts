import React from 'react';
import { NavLink } from 'react-router-dom';

function Menu() {
    return (
        <div>
            <nav>
                <ul>
                    <li>
                        <NavLink
                            to="/"
                            style={({ isActive }) => ({
                                color: isActive ? 'green' : 'pink',
                            })}
                            end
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
        </div>
    );
}

export default Menu;
