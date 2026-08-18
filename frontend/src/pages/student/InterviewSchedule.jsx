import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import Loading from '../../components/Loading';
import ErrorMessage from '../../components/ErrorMessage';

const InterviewSchedule = () => {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchInterviews = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get('/interviews/my-interviews');
      setInterviews(res.data.data?.interviews || []);
    } catch (err) {
      setError('Could not load scheduled interview sessions.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInterviews();
  }, []);

  if (loading) return <Loading message="Loading scheduled interviews..." />;

  return (
    <div className="interviews-page">
      <div className="page-header">
        <h1>Scheduled Interviews</h1>
        <p className="text-muted">Upcoming technical and HR interview rounds scheduled by recruiters.</p>
      </div>

      <ErrorMessage message={error} onRetry={fetchInterviews} />

      {interviews.length > 0 ? (
        <div className="cards-grid mt-3">
          {interviews.map((item) => {
            const scheduledDate = item.scheduledDate
              ? new Date(item.scheduledDate).toLocaleString()
              : 'TBD';

            return (
              <div key={item._id} className="card interview-card">
                <div className="interview-header">
                  <div>
                    <h3>Round {item.roundNumber}: {item.interviewType} Interview</h3>
                    <p className="text-muted font-semibold">
                      Interviewer: {item.interviewerName || 'Technical Panel'}
                    </p>
                  </div>
                  <span className="badge badge-warning">{item.status || 'Scheduled'}</span>
                </div>
                <div className="interview-body mt-2">
                  <p><strong>Date & Time:</strong> {scheduledDate}</p>
                  {item.meetingLink && (
                    <div className="mt-2">
                      <a
                        href={item.meetingLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary btn-sm"
                      >
                        Join Virtual Meeting ↗
                      </a>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="empty-state-card mt-3">
          <h3>No Interviews Scheduled</h3>
          <p className="text-muted">You have no pending interview invitations at this moment.</p>
        </div>
      )}
    </div>
  );
};

export default InterviewSchedule;