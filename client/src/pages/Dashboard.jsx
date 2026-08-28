import React, { useEffect, useState } from 'react';
import { userService } from '../services';
import '../styles/dashboard.css';

const Dashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const data = await userService.getDashboard();
        setDashboard(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) return <div className="loading">Loading dashboard...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!dashboard) return <div>No data available</div>;

  const { user, financials, stats, internship, recentTransactions } = dashboard;

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Welcome, {user.name}!</h1>
        <p>Level {user.level}</p>
      </div>

      <div className="dashboard-grid">
        {/* Financials */}
        <div className="card financials">
          <h2>💰 Financials</h2>
          <div className="stat">
            <span>Current Balance:</span>
            <strong>${financials.currentBalance.toFixed(2)}</strong>
          </div>
          <div className="stat">
            <span>Total Earnings:</span>
            <strong>${financials.totalEarnings.toFixed(2)}</strong>
          </div>
          <div className="stat">
            <span>Withdrawn:</span>
            <strong>${financials.withdrawnAmount.toFixed(2)}</strong>
          </div>
          <div className="stat">
            <span>Referral Bonus:</span>
            <strong>${financials.referralBonusEarned.toFixed(2)}</strong>
          </div>
        </div>

        {/* Activity Stats */}
        <div className="card stats">
          <h2>📊 Activity</h2>
          <div className="stat">
            <span>Tasks Completed:</span>
            <strong>{stats.completedTasks}</strong>
          </div>
          <div className="stat">
            <span>Referrals:</span>
            <strong>{stats.totalReferrals}</strong>
          </div>
          <div className="stat">
            <span>Recent Earnings:</span>
            <strong>${stats.recentEarnings.toFixed(2)}</strong>
          </div>
          <div className="stat">
            <span>Pending Payments:</span>
            <strong>{stats.pendingPayments}</strong>
          </div>
        </div>

        {/* Internship Status */}
        {!internship.completed && (
          <div className="card internship">
            <h2>🎓 Internship Program</h2>
            <p>Complete 4 days of unpaid training to unlock paid tasks.</p>
            <div className="progress-bar">
              <div className="progress" style={{ width: `${(4 - internship.daysRemaining) * 25}%` }}></div>
            </div>
            <p>{internship.daysRemaining} days remaining</p>
          </div>
        )}

        {/* Referral Code */}
        <div className="card referral">
          <h2>🎁 Referral Code</h2>
          <div className="code-box">{user.referralCode}</div>
          <p>Share this code to earn bonuses!</p>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="card recent-transactions">
        <h2>📝 Recent Transactions</h2>
        {recentTransactions.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {recentTransactions.map((tx) => (
                <tr key={tx._id}>
                  <td>{new Date(tx.createdAt).toLocaleDateString()}</td>
                  <td>{tx.description}</td>
                  <td>${tx.amount.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No recent transactions</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
