import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
    return (
        <div>
            Oh-Oh! 404 Not Found
            <Link to="/">Back to Home</Link>
        </div>
    );
}

export default NotFound;
