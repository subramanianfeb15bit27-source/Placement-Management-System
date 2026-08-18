import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../../services/api';
import Loading from '../../components/Loading';
import ErrorMessage from '../../components/ErrorMessage';

const JobForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    company: '',
    description: '',
    jobType: 'Full-time',
    salaryPackage: '',
    location: 'Bangalore / Hybrid',
    cgpaRequired: 7.5,
    allowedDepartments: ['CSE', 'IT', 'ECE'],
    noActiveBacklogs: true,
    skillsRequired: 'React.js, Node.js, MongoDB, Data Structures',
    deadline: '',
    isActive: true,
  });

  useEffect(() => {
    const initForm = async () => {
      setLoading(true);
      try {
        const companiesRes = await api.get('/companies?limit=100');
        setCompanies(companiesRes.data.data?.companies || []);

        if (isEditMode) {
          const jobRes = await api.get(`/jobs/${id}`);
          const job = jobRes.data.data.job;
          setFormData({
            title: job.title || '',
            company: typeof job.company === 'object' ? job.company._id : job.company || '',
            description: job.description || '',
            jobType: job.jobType || 'Full-time',
            salaryPackage: job.salaryPackage || '',
            location: job.location || '',
            cgpaRequired: job.eligibilityCriteria?.cgpaRequired || 0,
            allowedDepartments: job.eligibilityCriteria?.allowedDepartments || ['CSE', 'IT'],
            noActiveBacklogs: job.eligibilityCriteria?.noActiveBacklogs !== false,
            skillsRequired: job.skillsRequired ? job.skillsRequired.join(', ') : '',
            deadline: job.deadline ? job.deadline.split('T')[0] : '',
            isActive: job.isActive !== false,
          });
        }
      } catch (err) {
        setError('Could not load required data for job configuration.');
      } finally {
        setLoading(false);
      }
    };
    initForm();
  }, [id, isEditMode]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    setError(null);
  };

  const handleDepartmentChange = (dept) => {
    setFormData((prev) => {
      const exists = prev.allowedDepartments.includes(dept);
      const updated = exists
        ? prev.allowedDepartments.filter((d) => d !== dept)
        : [...prev.allowedDepartments, dept];
      return { ...prev, allowedDepartments: updated };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    if (!formData.title || !formData.company) {
      setError('Job Title and Company selection are mandatory.');
      setSaving(false);
      return;
    }

    const skillsArray = formData.skillsRequired
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    const payload = {
      title: formData.title,
      company: formData.company,
      description: formData.description,
      jobType: formData.jobType,
      salaryPackage: formData.salaryPackage,
      location: formData.location,
      eligibilityCriteria: {
        cgpaRequired: Number(formData.cgpaRequired),
        allowedDepartments: formData.allowedDepartments,
        noActiveBacklogs: formData.noActiveBacklogs,
      },
      skillsRequired: skillsArray,
      deadline: formData.deadline || undefined,
      isActive: formData.isActive,
    };

    try {
      if (isEditMode) {
        await api.put(`/jobs/${id}`, payload);
      } else {
        await api.post('/jobs', payload);
      }
      navigate('/admin/jobs');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save job posting.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loading message="Loading job builder..." />;

  const allDepts = ['CSE', 'IT', 'ECE', 'EEE', 'MECH'];

  return (
    <div className="auth-container">
      <div className="card admin-form-card">
        <div className="page-header-flex mb-3">
          <h2>{isEditMode ? 'Edit Job Opportunity' : 'Create Job Opportunity'}</h2>
          <Link to="/admin/jobs" className="btn btn-outline btn-sm">
            Cancel
          </Link>
        </div>

        <ErrorMessage message={error} />

        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          <div className="grid-2-cols">
            <div className="form-group">
              <label htmlFor="title">Job Title / Designation *</label>
              <input
                type="text"
                id="title"
                name="title"
                className="form-input"
                placeholder="e.g. Associate Software Engineer"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="company">Recruiting Company *</label>
              <select
                id="company"
                name="company"
                className="form-input"
                value={formData.company}
                onChange={handleChange}
                required
              >
                <option value="">Select a Company</option>
                {companies.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name} ({c.industry})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid-2-cols">
            <div className="form-group">
              <label htmlFor="salaryPackage">Salary Package (CTC)</label>
              <input
                type="text"
                id="salaryPackage"
                name="salaryPackage"
                className="form-input"
                placeholder="e.g. 18 LPA"
                value={formData.salaryPackage}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="location">Job Location</label>
              <input
                type="text"
                id="location"
                name="location"
                className="form-input"
                placeholder="e.g. Bangalore / Hybrid"
                value={formData.location}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="grid-2-cols">
            <div className="form-group">
              <label htmlFor="jobType">Employment Type</label>
              <select
                id="jobType"
                name="jobType"
                className="form-input"
                value={formData.jobType}
                onChange={handleChange}
              >
                <option value="Full-time">Full-time</option>
                <option value="Internship">Internship</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="deadline">Application Deadline</label>
              <input
                type="date"
                id="deadline"
                name="deadline"
                className="form-input"
                value={formData.deadline}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">Job Description</label>
            <textarea
              id="description"
              name="description"
              rows="4"
              className="form-input"
              placeholder="Detail the technical responsibilities and roles..."
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <div className="card sub-form-card mt-3">
            <h4>Eligibility Criteria Settings</h4>
            <div className="grid-2-cols mt-2">
              <div className="form-group">
                <label htmlFor="cgpaRequired">Minimum Required CGPA</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  max="10"
                  id="cgpaRequired"
                  name="cgpaRequired"
                  className="form-input"
                  value={formData.cgpaRequired}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group flex-checkbox">
                <label>
                  <input
                    type="checkbox"
                    name="noActiveBacklogs"
                    checked={formData.noActiveBacklogs}
                    onChange={handleChange}
                  />{' '}
                  No Active Backlogs Required
                </label>
              </div>
            </div>

            <div className="form-group mt-2">
              <label className="mb-1 block">Allowed Engineering Departments:</label>
              <div className="dept-checkboxes">
                {allDepts.map((dept) => (
                  <label key={dept} className="checkbox-pill">
                    <input
                      type="checkbox"
                      checked={formData.allowedDepartments.includes(dept)}
                      onChange={() => handleDepartmentChange(dept)}
                    />
                    <span>{dept}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="form-group mt-3">
            <label htmlFor="skillsRequired">Required Technical Skills (Comma separated)</label>
            <input
              type="text"
              id="skillsRequired"
              name="skillsRequired"
              className="form-input"
              placeholder="e.g. React.js, Node.js, MongoDB, Data Structures"
              value={formData.skillsRequired}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn btn-primary btn-block mt-3" disabled={saving}>
            {saving ? 'Saving Job Posting...' : isEditMode ? 'Update Job Posting' : 'Publish Job Opportunity'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default JobForm;