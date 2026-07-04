import React, { useState } from 'react';

export default function FacultyModal({ faculty, onClose }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [expandedPaper, setExpandedPaper] = useState(null);

  if (!faculty) return null;

  // Extract initials from name
  const getInitials = (name) => {
    const parts = name.replace("Dr.", "").replace("Prof.", "").trim().split(" ");
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return parts[0] ? parts[0][0].toUpperCase() : "F";
  };

  // Generate SVG chart data for publications
  const renderPublicationChart = () => {
    if (!faculty.research || faculty.research.length === 0) return null;

    // Group publications by year
    const pubYears = {};
    faculty.research.forEach((paper) => {
      const yr = paper.year;
      pubYears[yr] = (pubYears[yr] || 0) + 1;
    });

    // Let's establish a fixed range of years for a consistent axis, e.g. 2020 to 2025
    const yearsRange = [2020, 2021, 2022, 2023, 2024, 2025];
    const dataPoints = yearsRange.map((yr) => ({
      year: yr,
      count: pubYears[yr] || 0
    }));

    // SVG Layout Constants
    const svgWidth = 500;
    const svgHeight = 120;
    const paddingX = 40;
    const paddingY = 20;

    const chartWidth = svgWidth - paddingX * 2;
    const chartHeight = svgHeight - paddingY * 2;

    const maxCount = Math.max(...dataPoints.map((dp) => dp.count), 2); // ensure at least 2 for scale

    // Compute coordinates
    const points = dataPoints.map((dp, idx) => {
      const x = paddingX + (idx / (dataPoints.length - 1)) * chartWidth;
      const y = paddingY + chartHeight - (dp.count / maxCount) * chartHeight;
      return { x, y, ...dp };
    });

    // Generate Path descriptions
    const pathD = points.reduce((acc, pt, idx) => {
      return acc + `${idx === 0 ? 'M' : 'L'} ${pt.x} ${pt.y} `;
    }, '');

    // Area path (closed at the bottom)
    const areaD = pathD + `L ${points[points.length - 1].x} ${paddingY + chartHeight} L ${points[0].x} ${paddingY + chartHeight} Z`;

    return (
      <div className="chart-container">
        <h4 className="chart-title">Research Timeline (2020 - 2025)</h4>
        <div style={{ position: 'relative', width: '100%', overflowX: 'auto' }}>
          <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} width="100%" height={svgHeight} style={{ overflow: 'visible' }}>
            <defs>
              <linearGradient id="chart-area-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.4" />
                <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* Grid Lines */}
            {[0, 0.5, 1].map((ratio, i) => {
              const y = paddingY + ratio * chartHeight;
              return (
                <line
                  key={i}
                  x1={paddingX}
                  y1={y}
                  x2={svgWidth - paddingX}
                  y2={y}
                  stroke="var(--border-color)"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
              );
            })}

            {/* Area under the curve */}
            <path d={areaD} fill="url(#chart-area-grad)" />

            {/* Line Path */}
            <path d={pathD} fill="none" stroke="var(--primary)" strokeWidth="3" strokeLinecap="round" />

            {/* Data Dots & Tooltips */}
            {points.map((pt, idx) => (
              <g key={idx} className="chart-dot-group" style={{ cursor: 'pointer' }}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r="5"
                  fill="var(--bg-secondary)"
                  stroke="var(--accent-orange)"
                  strokeWidth="2.5"
                />
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r="9"
                  fill="var(--accent-orange)"
                  fillOpacity="0"
                  style={{ transition: 'fill-opacity 0.2s' }}
                  onMouseEnter={(e) => e.target.setAttribute('fill-opacity', '0.15')}
                  onMouseLeave={(e) => e.target.setAttribute('fill-opacity', '0')}
                />
                {/* Year Label */}
                <text
                  x={pt.x}
                  y={svgHeight - 4}
                  textAnchor="middle"
                  fill="var(--text-secondary)"
                  fontSize="9"
                  fontWeight="600"
                >
                  {pt.year}
                </text>
                {/* Value Label */}
                <text
                  x={pt.x}
                  y={pt.y - 10}
                  textAnchor="middle"
                  fill="var(--accent-orange)"
                  fontSize="10"
                  fontWeight="700"
                >
                  {pt.count > 0 ? pt.count : ''}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    );
  };

  const togglePaperAbstract = (idx) => {
    if (expandedPaper === idx) {
      setExpandedPaper(null);
    } else {
      setExpandedPaper(idx);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content-wrapper" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Modal Banner Profile Header */}
        <div className="modal-profile-header">
          <div className="modal-avatar-wrapper">
            <div className="modal-avatar-inner" style={{ background: faculty.avatarBg || 'linear-gradient(135deg, #10b981, #059669)' }}>
              {getInitials(faculty.name)}
            </div>
          </div>

          <div className="modal-identity">
            <span className="card-badge" style={{ marginBottom: '0.5rem' }}>{faculty.role}</span>
            <h2>{faculty.name}</h2>
            <div className="modal-designation">{faculty.designation}</div>
            
            <div className="modal-meta-grid">
              <div className="modal-meta-item">
                <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>{faculty.email}</span>
              </div>
              <div className="modal-meta-item">
                <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>{faculty.phone}</span>
              </div>
              <div className="modal-meta-item">
                <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <span>{faculty.cabin}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Navigation */}
        <div className="modal-tabs-nav">
          <button 
            className={`modal-tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </button>
          <button 
            className={`modal-tab-btn ${activeTab === 'qualifications' ? 'active' : ''}`}
            onClick={() => setActiveTab('qualifications')}
          >
            Qualifications
          </button>
          <button 
            className={`modal-tab-btn ${activeTab === 'research' ? 'active' : ''}`}
            onClick={() => setActiveTab('research')}
          >
            Research ({faculty.research?.length || 0})
          </button>
          <button 
            className={`modal-tab-btn ${activeTab === 'books' ? 'active' : ''}`}
            onClick={() => setActiveTab('books')}
          >
            Books & Chapters ({((faculty.books?.length || 0) + (faculty.chapters?.length || 0))})
          </button>
        </div>

        {/* Modal Body Content */}
        <div className="modal-body">
          
          {/* Tab 1: Overview */}
          {activeTab === 'overview' && (
            <div className="tab-pane">
              <div>
                <div className="section-title-wrapper">
                  <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <h3>Biography</h3>
                </div>
                <p className="bio-text">{faculty.biography}</p>
              </div>

              <div className="overview-grid">
                <div>
                  <div className="section-title-wrapper">
                    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                    <h3>Specializations</h3>
                  </div>
                  <div className="skills-list">
                    {faculty.specializations.map((spec, index) => (
                      <span key={index} className="skill-tag">{spec}</span>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="section-title-wrapper">
                    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                    <h3>Courses Taught</h3>
                  </div>
                  <ul style={{ paddingLeft: '1.2rem', color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                    {faculty.coursesTaught.map((course, index) => (
                      <li key={index} style={{ marginBottom: '0.35rem' }}>{course}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {faculty.committees && faculty.committees.length > 0 && (
                <div>
                  <div className="section-title-wrapper">
                    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                    <h3>Committees & Portfolios</h3>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.75rem' }}>
                    {faculty.committees.map((comm, index) => (
                      <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--text-secondary)', backgroundColor: 'var(--bg-tertiary)', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)' }}>
                        <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" style={{ color: 'var(--primary)', flexShrink: 0 }}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>{comm}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Tab 2: Qualifications */}
          {activeTab === 'qualifications' && (
            <div className="tab-pane">
              <div className="section-title-wrapper">
                <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                </svg>
                <h3>Academic Credentials</h3>
              </div>

              <div className="qualification-timeline">
                {faculty.qualifications.map((qual, idx) => (
                  <div key={idx} className="qualification-node">
                    <div className="qualification-dot"></div>
                    <div className="qualification-year">{qual.year}</div>
                    <div className="qualification-title">{qual.degree}</div>
                    <div className="qualification-inst">{qual.institution}</div>
                    {qual.thesis && (
                      <div className="qualification-thesis">
                        <strong>Thesis: </strong> "{qual.thesis}"
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: Research & Publications */}
          {activeTab === 'research' && (
            <div className="tab-pane">
              <div className="section-title-wrapper">
                <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                </svg>
                <h3>Research Publications</h3>
              </div>

              {/* Dynamic SVG Timeline */}
              {renderPublicationChart()}

              <div className="research-list">
                {faculty.research && faculty.research.length > 0 ? (
                  faculty.research.map((paper, idx) => (
                    <div key={idx} className="research-card">
                      <div className="research-card-header">
                        <h4 className="research-title">{paper.title}</h4>
                        {paper.citations !== undefined && (
                          <span className="research-citation-badge">Citations: {paper.citations}</span>
                        )}
                      </div>
                      <div className="research-meta">
                        <span><strong>Authors:</strong> {paper.authors}</span>
                        <span>•</span>
                        <span><strong>Published in:</strong> {paper.journal} ({paper.year})</span>
                      </div>
                      
                      {paper.abstract && (
                        <div style={{ marginTop: '0.75rem' }}>
                          <button 
                            onClick={() => togglePaperAbstract(idx)}
                            style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontSize: '0.8rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.25rem', padding: 0 }}
                          >
                            <span>{expandedPaper === idx ? 'Hide Abstract' : 'View Abstract'}</span>
                            <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" style={{ transform: expandedPaper === idx ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                            </svg>
                          </button>
                          
                          {expandedPaper === idx && (
                            <p className="research-abstract">{paper.abstract}</p>
                          )}
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="no-items-placeholder">No research publications documented yet.</div>
                )}
              </div>
            </div>
          )}

          {/* Tab 4: Books & Chapters */}
          {activeTab === 'books' && (
            <div className="tab-pane">
              <div className="publications-twin-grid">
                
                {/* Books Block */}
                <div>
                  <div className="section-title-wrapper">
                    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                    <h3>Books Authored/Edited</h3>
                  </div>

                  <div className="pub-list">
                    {faculty.books && faculty.books.length > 0 ? (
                      faculty.books.map((book, idx) => (
                        <div key={idx} className="pub-item-card">
                          <div className="pub-item-icon">
                            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                            </svg>
                          </div>
                          <div>
                            <div className="pub-item-title">{book.title}</div>
                            <div className="pub-item-meta">
                              <span>Role: <strong>{book.role}</strong></span>
                              <span> | Published by: {book.publisher} ({book.year})</span>
                              <br />
                              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>ISBN: {book.isbn}</span>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="no-items-placeholder">No books documented yet.</div>
                    )}
                  </div>
                </div>

                {/* Chapters Block */}
                <div>
                  <div className="section-title-wrapper">
                    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                    </svg>
                    <h3>Book Chapters Contributed</h3>
                  </div>

                  <div className="pub-list">
                    {faculty.chapters && faculty.chapters.length > 0 ? (
                      faculty.chapters.map((chap, idx) => (
                        <div key={idx} className="pub-item-card">
                          <div className="pub-item-icon">
                            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                          </div>
                          <div>
                            <div className="pub-item-title">"{chap.title}"</div>
                            <div className="pub-item-meta">
                              <span>Book: <em>{chap.bookTitle}</em></span>
                              <br />
                              <span>Pages: {chap.pages} | Publisher: {chap.publisher} ({chap.year})</span>
                              {chap.editors && (
                                <span style={{ display: 'block', fontSize: '0.72rem', color: 'var(--text-muted)' }}>Editors: {chap.editors}</span>
                              )}
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="no-items-placeholder">No book chapters documented yet.</div>
                    )}
                  </div>
                </div>

              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
