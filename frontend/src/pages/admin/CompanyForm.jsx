import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../../services/api';
import Loading from '../../components/Loading';
import ErrorMessage from '../../components/ErrorMessage';

const CompanyForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const [loading, setLoading] = useState(isEditMode);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    website: '',
    industry: 'Software & Technology',
    description: '',
    address: '',
    hrContactName: '',
    hrEmail: '',
  });

  useEffect(() => {
    if (isEditMode) {
      const fetchCompany = async () => {
        try {
          const res = await api.get(`/companies/${id}`);
          const company = res.data.data.company;
          setFormData({
            name: company.name || '',
            website: company.website || '',
            industry: company.industry || 'Software & Technology',
            description: company.description || '',
            address: company.address || '',
            hrContactName: company.hrContactName || '',
            hrEmail: company.hrEmail || '',
          });
        } catch (err) {
          setError('Could not load company details for editing.');
        } finally {
          setLoading(false);
        }
      };
      fetchCompany();
    }
  }, [id, isEditMode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    if (!formData.name || !formData.hrEmail) {
      setError('Company Name and HR Email are mandatory.');
      setSaving(false);
      return;
    }

    try {
      if (isEditMode) {
        await api.put(`/companies/${id}`, formData);
      } else {
        await api.post('/companies', formData);
      }
      navigate('/admin/companies');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save company profile.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loading message="Loading form data..." />;

  return (
    <div className="auth-container">
      <div className="card admin-form-card">
        <div className="page-header-flex mb-3">
          <h2>{isEditMode ? 'Edit Company Profile' : 'Add New Company'}</h2>
          <Link to="/admin/companies" className="btn btn-outline btn-sm">
            Cancel
          </Link>
        </div>

        <ErrorMessage message={error} />

        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          <div className="form-group">
            <label htmlFor="name">Company Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              className="form-input"
              placeholder="e.g. Google India"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="grid-2-cols">
            <div className="form-group">
              <label htmlFor="industry">Industry / Sector</label>
              <input
                type="text"
                id="industry"
                name="industry"
                className="form-input"
                placeholder="e.g. Software & Technology"
                value={formData.industry}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="website">Official Website URL</label>
              <input
                type="url"
                id="website"
                name="website"
                className="form-input"
                placeholder="https://careers.google.com"
                value={formData.website}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="address">Headquarters Address / Location</label>
            <input
              type="text"
              id="address"
              name="address"
              className="form-input"
              placeholder="e.g. Bangalore, Karnataka"
              value={formData.address}
              onChange={handleChange}
            />
          </div>

          <div className="grid-2-cols">
            <div className="form-group">
              <label htmlFor="hrContactName">HR Contact Person</label>
              <input
                type="text"
                id="hrContactName"
                name="hrContactName"
                className="form-input"
                placeholder="e.g. Sundar P."
                value={formData.hrContactName}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="hrEmail">HR Contact Email *</label>
              <input
                type="email"
                id="hrEmail"
                name="hrEmail"
                className="form-input"
                placeholder="e.g. hr@company.com"
                value={formData.hrEmail}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">Company Profile & Description</label>
            <textarea
              id="description"
              name="description"
              rows="4"
              className="form-input"
              placeholder="Provide an overview of the organization..."
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn btn-primary btn-block mt-2" disabled={saving}>
            {saving ? 'Saving...' : isEditMode ? 'Update Company Profile' : 'Create Company Profile'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CompanyForm;