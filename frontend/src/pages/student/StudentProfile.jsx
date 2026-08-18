import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import Loading from '../../components/Loading';
import ErrorMessage from '../../components/ErrorMessage';

const StudentProfile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProfile = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get('/students/profile');
      setProfile(res.data.data.student);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch student profile.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  if (loading) return <Loading message="Loading profile..." />;

  return (
    <div className="profile-container">
      <div className="profile-header-card">
        <div className="profile-avatar-section">
          <img
            src={profile?.avatar || 'https://ui-avatars.com/api/?name=Student'}
            alt="Profile Avatar"
            className="profile-avatar"
          />
          <div>
            <h2>{profile?.name}</h2>
            <p className="text-muted">{profile?.email}</p>
            <span
              className={`badge ${
                profile?.isProfileComplete ? 'badge-success' : 'badge-danger'
              } mt-1`}
            >
              {profile?.isProfileComplete ? 'Profile Complete' : 'Profile Incomplete'}
            </span>
          </div>
        </div>
        <Link to="/profile/edit" className="btn btn-primary">
          Edit Profile
        </Link>
      </div>

      <ErrorMessage message={error} onRetry={fetchProfile} />

      <div className="profile-details-grid mt-3">
        <div className="card profile-info-card">
          <h3>Academic Information</h3>
          <div className="info-row">
            <span className="label">Enrollment Number:</span>
            <span className="value font-semibold">{profile?.enrollmentNumber || 'N/A'}</span>
          </div>
          <div className="info-row">
            <span className="label">Department:</span>
            <span className="value">{profile?.department || 'Not specified'}</span>
          </div>
          <div className="info-row">
            <span className="label">Current CGPA:</span>
            <span className="value">{profile?.cgpa ? `${profile.cgpa} / 10.0` : 'Not specified'}</span>
          </div>
          <div className="info-row">
            <span className="label">Passing Year:</span>
            <span className="value">{profile?.passingYear || 'Not specified'}</span>
          </div>
        </div>

        <div className="card profile-info-card">
          <h3>Skills & Resume</h3>
          <div className="skills-section mt-1">
            <span className="label block mb-1">Technical Skills:</span>
            <div className="job-skills-container">
              {profile?.skills && profile.skills.length > 0 ? (
                profile.skills.map((skill, idx) => (
                  <span key={idx} className="skill-tag">
                    {skill}
                  </span>
                ))
              ) : (
                <span className="text-muted">No skills added yet.</span>
              )}
            </div>
          </div>

          <div className="resume-section mt-3">
            <span className="label block mb-1">Resume Document:</span>
            {profile?.resumeLink ? (
              <a
                href={profile.resumeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm"
              >
                View Attached Resume ↗
              </a>
            ) : (
              <p className="text-muted">No resume link provided.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;