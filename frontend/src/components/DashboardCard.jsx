import React from 'react';

const DashboardCard = ({ title, value, subtitle, icon, badgeText, badgeType = 'primary' }) => {
  return (
    <div className="dashboard-card">
      <div className="dashboard-card-header">
        <span className="dashboard-card-title">{title}</span>
        {icon && <span className="dashboard-card-icon">{icon}</span>}
      </div>
      <div className="dashboard-card-body">
        <h3 className="dashboard-card-value">{value}</h3>
        {badgeText && (
          <span className={`badge badge-${badgeType}`}>{badgeText}</span>
        )}
      </div>
      {subtitle && <p className="dashboard-card-subtitle">{subtitle}</p>}
    </div>
  );
};

export default DashboardCard;