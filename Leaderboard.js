import React, { useState, useEffect } from 'react';
import './Leaderboard.css';

function Leaderboard() {
    const [leaderboardData, setLeaderboardData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // IMPORTANT: Ensure this matches your backend server's URL
        fetch('http://localhost:5000/api/leaderboard')
            .then(response => {
                if (!response.ok) {
                   throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.json();
            })
            .then(data => {
                setLeaderboardData(data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Error fetching leaderboard data:", error);
                setError("Failed to load leaderboard data. Please try again later.");
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <div className="leaderboard-container">Loading leaderboard...</div>;
    }

    if (error) {
        return <div className="leaderboard-container error-message">{error}</div>;
    }

    return (
        <div className="leaderboard-container">
            <h2>Top Interns Leaderboard</h2>
            {leaderboardData.length > 0 ? (
                <table>
                    <thead>
                        <tr>
                            <th>Rank</th>
                            <th>Intern Name</th>
                            <th>Donations Raised</th>
                        </tr>
                    </thead>
                    <tbody>
                        {leaderboardData.map((intern) => (
                            <tr key={intern.id}>
                                <td>{intern.position}</td>
                                <td>{intern.name}</td>
                                <td>${intern.donations.toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                <p>No leaderboard data available.</p>
            )}
        </div>
    );
}

export default Leaderboard;