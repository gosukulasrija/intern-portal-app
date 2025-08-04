import React, { useState } from 'react';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import Leaderboard from './components/Leaderboard';
import './App.css';

function App() {
    const [loggedIn, setLoggedIn] = useState(false);
    const [internName, setInternName] = useState('');
    const [showLeaderboard, setShowLeaderboard] = useState(false);

    const handleLogin = (name) => {
        setInternName(name);
        setLoggedIn(true);
    };

    return (
        <div className="App">
            {!loggedIn ? (
                <LoginPage onLogin={handleLogin} />
            ) : (
                <>
                    <nav className="main-nav">
                        <button onClick={() => setShowLeaderboard(false)}>Dashboard</button>
                        <button onClick={() => setShowLeaderboard(true)}>Leaderboard</button>
                    </nav>
                    {showLeaderboard ? (
                        <Leaderboard />
                    ) : (
                        <Dashboard internName={internName} />
                    )}
                </>
            )}
        </div>
    );
}

export default App;