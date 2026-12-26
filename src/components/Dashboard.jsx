import React from "react";

function Dashboard({ stats }) {
  return (
    <section className="dashboard">
      <div className="welcome-section">
        <p className="eyebrow">YOUR CINEMA, YOUR COLLECTION</p>
        <h1>Every Movie Has a Story.</h1>
        <p className="welcome-text">
          Keep track of your favourites, discover your next watch
          and build your personal movie universe.
        </p>
      </div>

      <div className="stats-container">
        <div className="stat-card">
          <div className="stat-icon">🎞️</div>
          <div>
            <p>Total Movies</p>
            <h2>{stats.total}</h2>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🍿</div>
          <div>
            <p>Watched</p>
            <h2>{stats.watched}</h2>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⏳</div>
          <div>
            <p>To Watch</p>
            <h2>{stats.pending}</h2>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;