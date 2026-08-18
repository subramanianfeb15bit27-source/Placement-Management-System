import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../services/api';
import Loading from '../../components/Loading';
import ErrorMessage from '../../components/ErrorMessage';

const StudentDetails = () => {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStudentDetails = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await api.get(`/students/${id}`);
        setStudent(res.data.data.student);
      } catch (err) {
        setError('Could not fetch candidate profile details.');
      } finally {
        setLoading(false);
      }
    };
    fetchStudentDetails();
  }, [id]);

  if (loading) return <Loading message="Loading candidate file..." />;
  if (error) return <ErrorMessage message={error} />;
  if (!student) return <p>Student not found.</p>;

  return (
    <div className="student-details-page">
      <Link to="/admin/students" className="btn btn-outline btn-sm mb-3">
        ← Back to Student Roster
      </Link>

      <div className="card profile-header-card">
        <div className="profile-avatar-section">
          <img
            src={student.avatar || 'https://ui-avatars.com/api/?name=Candidate'}
            alt="Candidate"
            className="profile-avatar"
          />
          <div>
            <h2>{student.name}</h2>
            <p className="text-muted">{student.email}</p>
            <span className="badge badge-primary mt-1">
              Enrollment: {student.enrollmentNumber || 'N/A'}
            </span>
          </div>
        </div>
      </div>

      <div className="profile-details-grid mt-3">
        <div className="card profile-info-card">
          <h3>Academic Information</h3>
          <div className="info-row">
            <span className="label">Department:</span>
            <span className="value font-semibold">{student.department || 'N/A'}</span>
          </div>
          <div className="info-row">
            <span className="label">Current CGPA:</span>
            <span className="value">{student.cgpa ? `${student.cgpa} / 10.0` : 'Not Set'}</span>
          </div>
          <div className="info-row">
            <span className="label">Graduation Year:</span>
            <span className="value">{student.passingYear || 'N/A'}</span>
          </div>
          <div className="info-row">
            <span className="label">Profile Complete:</span>
            <span className="value">
              {student.isProfileComplete ? 'Complete' : 'Incomplete'}
            </span>
          </div>
        </div>

        <div className="card profile-info-card">
          <h3>Skills & Resume verification</h3>
          <div className="skills-section mt-1">
            <span className="label block mb-1">Declared Skills:</span>
            <div className="job-skills-container">
              {student.skills && student.skills.length > 0 ? (
                student.skills.map((skill, idx) => (
                  <span key={idx} className="skill-tag">
                    {skill}
                  </span>
                ))
              ) : (
                <span className="text-muted">No skills listed.</span>
              )}
            </div>
          </div>

          <div className="resume-section mt-3">
            <span className="label block mb-1">Resume Document:</span>
            {student.resumeLink ? (
              <a
                href={student.resumeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                Open Google Drive Resume ↗
              </a>
            ) : (
              <p className="text-muted">No resume link provided by student.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDetails;