import React from 'react';
import { Link } from 'react-router-dom';

const StudentTable = ({ students, onToggleEligibility }) => {
  if (!students || students.length === 0) {
    return <p className="text-muted mt-2">No students found matching the criteria.</p>;
  }

  return (
    <div className="table-responsive">
      <table className="custom-table">
        <thead>
          <tr>
            <th>Enrollment No.</th>
            <th>Full Name</th>
            <th>Department</th>
            <th>CGPA</th>
            <th>Profile Status</th>
            <th>Eligibility</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student._id}>
              <td className="font-semibold">{student.enrollmentNumber || 'N/A'}</td>
              <td>{student.name}</td>
              <td>{student.department || 'N/A'}</td>
              <td>{student.cgpa ? `${student.cgpa} / 10` : 'Not Set'}</td>
              <td>
                <span className={`badge ${student.isProfileComplete ? 'badge-success' : 'badge-warning'}`}>
                  {student.isProfileComplete ? 'Complete' : 'Incomplete'}
                </span>
              </td>
              <td>
                <span className={`badge ${student.isEligible !== false ? 'badge-info' : 'badge-danger'}`}>
                  {student.isEligible !== false ? 'Eligible' : 'Restricted'}
                </span>
              </td>
              <td className="table-actions">
                <Link to={`/admin/students/${student._id}`} className="btn btn-outline btn-sm">
                  View Profile
                </Link>
                <button
                  type="button"
                  className="btn btn-admin btn-sm"
                  onClick={() => onToggleEligibility(student)}
                >
                  {student.isEligible !== false ? 'Restrict' : 'Allow'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentTable;