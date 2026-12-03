
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [waterData, setWaterData] = useState({
        totalUsage: 0,
        waterSaved: 0,
        leakageAlerts: 0,
        monthlyUsage: 0
    });

    useEffect(() => {
        const token = localStorage.getItem("token");
        const savedUser = localStorage.getItem("user");

        if (!token) {
            navigate("/login");
            return;
        }

        try {
            if (savedUser) {
                setUser(JSON.parse(savedUser));
            }
        } catch (err) {
            localStorage.removeItem("user");
        }

        const loadDashboard = async () => {
            try {
                const response = await fetch(
                    "http://localhost:5000/api/water/dashboard",
                    {
                        method: "GET",
                        headers: {
                            "Authorization": `Bearer ${token}`,
                            "Content-Type": "application/json"
                        }
                    }
                );

                if (response.status === 401 || response.status === 403) {
                    localStorage.removeItem("token");
                    localStorage.removeItem("user");
                    navigate("/login");
                    return;
                }

                if (!response.ok) {
                    throw new Error("Dashboard API failed");
                }

                const data = await response.json();

                setWaterData({
                    totalUsage: data.totalUsage ?? 0,
                    waterSaved: data.waterSaved ?? 0,
                    leakageAlerts: data.leakageAlerts ?? 0,
                    monthlyUsage: data.monthlyUsage ?? 0
                });

            } catch (err) {
                console.error(err);
                setError("Unable to load water data.");
            } finally {
                setLoading(false);
            }
        };

        loadDashboard();
    }, [navigate]);

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        alert("Logout Successful!");
        navigate("/login");
    };

    if (loading) {
        return <h2>Loading Dashboard...</h2>;
    }

    return (
        <div className="dashboard-container">
            <h1>💧 Neer Mitra Dashboard</h1>

            <h2>Welcome, {user?.name || "User"}!</h2>

            <p>Smart Water Saving Management System</p>

            {error && <p style={{ color: "red" }}>{error}</p>}

            <div className="dashboard-cards">

                <div className="card">
                    <h3>💧 Total Water Usage</h3>
                    <h2>{waterData.totalUsage} Litres</h2>
                </div>

                <div className="card">
                    <h3>🌱 Water Saved</h3>
                    <h2>{waterData.waterSaved} Litres</h2>
                </div>

                <div className="card">
                    <h3>🚨 Leakage Alerts</h3>
                    <h2>{waterData.leakageAlerts}</h2>
                </div>

                <div className="card">
                    <h3>📊 Monthly Usage</h3>
                    <h2>{waterData.monthlyUsage} Litres</h2>
                </div>

            </div>

            <button onClick={logout}>Logout</button>
        </div>
    );
}

export default Dashboard;
