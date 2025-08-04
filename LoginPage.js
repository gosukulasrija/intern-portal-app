import React, { useState } from 'react';
import './LoginPage.css';

function LoginPage({ onLogin }) {
    const [username, setUsername] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (username) {
            onLogin(username);
        }
    };

    return (
        <div className="login-container">
            <h2>Intern Portal Login</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="username">Username:</label>
                    <input
                        type="text"
                        id="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Enter your name"
                        required
                    />
                </div>
                <button type="submit">Login</button>
            </form>
            <p className="signup-text">Don't have an account? <a href="#">Sign up (Dummy)</a></p>
        </div>
    );
}

export default LoginPage;