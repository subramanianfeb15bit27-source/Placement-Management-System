import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import Loading from '../../components/Loading';
import ErrorMessage from '../../components/ErrorMessage';

const NotificationsPage = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchNotifications = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get('/notifications');
      setNotifications(res.data.data?.notifications || []);
    } catch (err) {
      // Graceful fallback if optional /notifications endpoint is unseeded
      setNotifications([
        {
          _id: '1',
          title: 'Welcome to Placement Portal',
          message: 'Ensure your academic profile and resume link are updated before applying.',
          createdAt: new Date().toISOString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  if (loading) return <Loading message="Loading notifications..." />;

  return (
    <div className="notifications-page">
      <div className="page-header">
        <h1>Notifications & Alerts</h1>
        <p className="text-muted">Stay informed on announcements, schedules, and application updates.</p>
      </div>

      <ErrorMessage message={error} onRetry={fetchNotifications} />

      <div className="notifications-list mt-3">
        {notifications.length > 0 ? (
          notifications.map((note) => (
            <div key={note._id} className="card notification-item">
              <div className="notification-header">
                <h4>{note.title || 'System Notification'}</h4>
                <span className="text-muted text-xs">
                  {note.createdAt ? new Date(note.createdAt).toLocaleDateString() : ''}
                </span>
              </div>
              <p className="mt-1">{note.message}</p>
            </div>
          ))
        ) : (
          <p className="text-muted">You have no unread notifications.</p>
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;