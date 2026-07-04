import React from 'react';

export default function FacultyCard({ faculty, onViewProfile }) {
  // Extract initials from name for the avatar
  const getInitials = (name) => {
    const parts = name.replace("Dr.", "").replace("Prof.", "").trim().split(" ");
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return parts[0] ? parts[0][0].toUpperCase() : "F";
  };

  return (
    <div className="faculty-card">
      <div className="card-header-decor"></div>
      
      <div className="card-profile-section">
        <div className="avatar-container">
          <div className="avatar-inner" style={{ background: faculty.avatarBg || 'linear-gradient(135deg, #10b981, #059669)' }}>
            {getInitials(faculty.name)}
          </div>
          <div className="avatar-gender-indicator" title={faculty.gender === 'female' ? 'Female Faculty' : 'Male Faculty'}>
            {faculty.gender === 'female' ? (
              // Female Icon
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4a6 6 0 100 12 6 6 0 000-12zM12 16v6M9 19h6" />
              </svg>
            ) : (
              // Male Icon
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 12V3m0 0l3 3m-3-3L9 6m9 9a6 6 0 11-12 0 6 6 0 0112 0z" />
              </svg>
            )}
          </div>
        </div>
        
        <div className="card-identity">
          <span className="card-badge">{faculty.role}</span>
          <h3>{faculty.name}</h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '500' }}>{faculty.department}</p>
        </div>
      </div>

      <div className="card-details-section">
        <div className="card-info-item">
          <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
          <span className="card-info-text">{faculty.cabin}</span>
        </div>

        <div className="card-info-item">
          <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <span className="card-info-text" title={faculty.email}>{faculty.email}</span>
        </div>

        <div className="card-tags-list">
          {faculty.specializations.slice(0, 3).map((spec, index) => (
            <span key={index} className="card-tag">{spec}</span>
          ))}
          {faculty.specializations.length > 3 && (
            <span className="card-tag" style={{ borderStyle: 'dashed' }}>
              +{faculty.specializations.length - 3} more
            </span>
          )}
        </div>
      </div>

      <div className="card-action-section">
        <button className="view-profile-btn" onClick={() => onViewProfile(faculty)}>
          <span>View Full Profile</span>
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      </div>
    </div>
  );
}
