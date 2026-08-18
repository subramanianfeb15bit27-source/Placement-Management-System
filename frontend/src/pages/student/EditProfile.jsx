import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import Loading from '../../components/Loading';
import ErrorMessage from '../../components/ErrorMessage';

const EditProfile = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    department: 'IT',
    cgpa: '',
    passingYear: 2026,
    skills: '',
    resumeLink: '',
  });

  useEffect(() => {
    const fetchCurrentProfile = async () => {
      try {
        const res = await api.get('/students/profile');
        const student = res.data.data.student;
        setFormData({
          name: student.name || '',
          department: student.department || 'IT',
          cgpa: student.cgpa || '',
          passingYear: student.passingYear || 2026,
          skills: student.skills ? student.skills.join(', ') : '',
          resumeLink: student.resumeLink || '',
        });
      } catch (err) {
        setError('Could not load profile data for editing.');
      } finally {
        setLoading(false);
      }
    };
    fetchCurrentProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError(null);
    setSuccessMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSuccessMsg('');

    const skillsArray = formData.skills
      ? formData.skills
          .split(',')
          .map((s) => s.trim())
          .filter((s) => s.length > 0)
      : [];

    const payload = {
      name: formData.name,
      department: formData.department,
      cgpa: Number(formData.cgpa),
      passingYear: Number(formData.passingYear),
      skills: skillsArray,
      resumeLink: formData.resumeLink,
    };

    try {
      await api.put('/students/profile', payload);
      setSuccessMsg('Profile updated successfully! Redirecting...');
      setTimeout(() => {
        navigate('/profile');
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loading message="Loading editor..." />;

  return (
    <div className="auth-container">
      <div className="card edit-profile-card">
        <h2>Edit Student Profile</h2>
        <p className="text-muted mb-3">Update your academic qualifications and resume</p>

        <ErrorMessage message={error} />
        {successMsg && <div className="alert alert-success">{successMsg}</div>}

        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              className="form-input"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="grid-2-cols">
            <div className="form-group">
              <label htmlFor="department">Department</label>
              <select
                id="department"
                name="department"
                className="form-input"
                value={formData.department}
                onChange={handleChange}
              >
                <option value="CSE">CSE</option>
                <option value="IT">IT</option>
                <option value="ECE">ECE</option>
                <option value="EEE">EEE</option>
                <option value="MECH">MECH</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="cgpa">CGPA (Out of 10)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="10"
                id="cgpa"
                name="cgpa"
                className="form-input"
                placeholder="e.g. 8.5"
                value={formData.cgpa}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="grid-2-cols">
            <div className="form-group">
              <label htmlFor="passingYear">Passing Year</label>
              <input
                type="number"
                id="passingYear"
                name="passingYear"
                className="form-input"
                value={formData.passingYear}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="resumeLink">Resume Link (Google Drive / URL)</label>
              <input
                type="url"
                id="resumeLink"
                name="resumeLink"
                className="form-input"
                placeholder="https://drive.google.com/..."
                value={formData.resumeLink}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="skills">Technical Skills (Comma separated)</label>
            <input
              type="text"
              id="skills"
              name="skills"
              className="form-input"
              placeholder="React.js, Node.js, MongoDB, Data Structures"
              value={formData.skills}
              onChange={handleChange}
            />
          </div>

          <div className="form-actions-flex mt-2">
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => navigate('/profile')}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving...' : 'Save Profile Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;