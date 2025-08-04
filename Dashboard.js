import React, { useState, useEffect } from 'react';
import './Dashboard.css';

function Dashboard({ internName }) {
    const [dashboardData, setDashboardData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // IMPORTANT: Ensure this matches your backend server's URL
        fetch('http://localhost:5000/api/dashboard-data')
            .then(response => {
                if (!response.ok) {
                  throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.json();
            })
            .then(data => {
                setDashboardData(data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Error fetching dashboard data:", error);
                setError("Failed to load dashboard data. Please try again later.");
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <div className="dashboard-container">Loading dashboard...</div>;
    }

    if (error) {
        return <div className="dashboard-container error-message">{error}</div>;
    }

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h1>Welcome, {internName || dashboardData.userName}!</h1>
            </header>
            <section className="dashboard-stats">
                <div className="stat-card">
                    <h3>Your Referral Code</h3>
                    <p>{dashboardData.referralCode}</p>
                </div>
                <div className="stat-card">
                    <h3>Total Donations Raised</h3>
                    <p>${dashboardData.totalDonations.toLocaleString()}</p>
                </div>
            </section>
            <section className="rewards-section">
                <h2>Rewards & Unlockables</h2>
                <div className="rewards-grid">
                    <div className="reward-item">
                        <img src="https://via.placeholder.com/100x100?text=Badge+1" alt="Reward Badge 1" />
                        <p>Bronze Supporter Badge</p>
                    </div>
                    <div className="reward-item">
                        <img src="https://via.placeholder.com/100x100?text=Item+A" alt="Reward Item A" />
                        <p>Exclusive Digital Wallpaper</p>
                    </div>
                    <div className="reward-item locked">
                        <img src="https://via.placeholder.com/100x100?text=Locked" alt="Locked Item" />
                        <p>Mystery Item (Locked)</p>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Dashboard;