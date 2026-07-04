import React, { useState, useEffect } from 'react';
import { facultyData } from './data/facultyData';
import StatsDashboard from './components/StatsDashboard';
import FacultyCard from './components/FacultyCard';
import FacultyModal from './components/FacultyModal';

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRoles, setSelectedRoles] = useState([]);
  const [selectedSpecs, setSelectedSpecs] = useState([]);
  const [activeFaculty, setActiveFaculty] = useState(null);
  const [theme, setTheme] = useState('light');
  
  // Navigation State: 'about', 'academic', 'tnp'
  const [pageMode, setPageMode] = useState('about');
  
  // About Page Sub-tabs: 'birts', 'director'
  const [aboutSubTab, setAboutSubTab] = useState('birts');

  // Sync theme with body
  useEffect(() => {
    // Vite development hot updates
  }, [theme]);

  // Extract all unique roles and specializations from data dynamically
  const allRoles = [...new Set(facultyData.map(f => f.role))];
  
  // Filter specializations based on active category
  const activeFacultyData = facultyData.filter(f => f.category === pageMode);
  const allSpecs = [...new Set(activeFacultyData.flatMap(f => f.specializations))];

  // Handle Role Filter Toggles
  const handleRoleToggle = (role) => {
    if (selectedRoles.includes(role)) {
      setSelectedRoles(selectedRoles.filter(r => r !== role));
    } else {
      setSelectedRoles([...selectedRoles, role]);
    }
  };

  // Handle Specialization Filter Toggles
  const handleSpecToggle = (spec) => {
    if (selectedSpecs.includes(spec)) {
      setSelectedSpecs(selectedSpecs.filter(s => s !== spec));
    } else {
      setSelectedSpecs([...selectedSpecs, spec]);
    }
  };

  // Clear all active filters
  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedRoles([]);
    setSelectedSpecs([]);
  };

  // Filter Logic (Category-specific + Sidebar filters)
  const filteredFaculty = facultyData.filter((faculty) => {
    if (faculty.category !== pageMode) return false;

    const matchesSearch = 
      faculty.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faculty.designation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faculty.biography.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faculty.specializations.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesRole = 
      selectedRoles.length === 0 || 
      selectedRoles.includes(faculty.role);

    const matchesSpec = 
      selectedSpecs.length === 0 || 
      faculty.specializations.some(s => selectedSpecs.includes(s));

    return matchesSearch && matchesRole && matchesSpec;
  });

  // Sort Logic (Academic ranks: Director first, HOD second, Teachers third)
  const roleRanks = {
    'Director': 1,
    'HOD': 2,
    'Teacher': 3,
    'Placement Head': 1,
    'Soft Skills Trainer': 2,
    'Technical Trainer': 3
  };

  const sortedFaculty = [...filteredFaculty].sort((a, b) => {
    const rankA = roleRanks[a.role] || 99;
    const rankB = roleRanks[b.role] || 99;
    return rankA - rankB;
  });

  // Find Director Prof. Amit Saxena directly for the corner highlights
  const directorBirts = facultyData.find(f => f.id === 'prof-amit-saxena');

  return (
    <div className={`app-container ${theme}`}>
      {/* BIRTS-Style Navigation Header */}
      <header className="app-header">
        <div className="header-container">
          <div className="logo-section">
            <svg className="bgi-logo-svg" viewBox="0 0 210 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g transform="translate(2, 4)">
                <path className="bgi-shield-navy" d="M18 0 L36 8 V24 C36 34 28 38 18 40 C8 38 0 34 0 24 V8 Z"/>
                <path className="bgi-shield-gold" d="M18 3 L33 10 V23 C33 31 26 35 18 37 C10 35 3 31 3 23 V10 Z"/>
                <path className="bgi-shield-navy" d="M18 5 L30 11 V22 C30 29 24 33 18 35 C12 35 6 29 6 22 V11 Z"/>
                <polygon points="18,10 21,17 28,17 23,21 25,28 18,24 11,28 13,21 8,17 15,17" fill="#ffffff"/>
              </g>
              <text className="bgi-text-primary" x="48" y="20" fontFamily="'Outfit', sans-serif" fontWeight="800" fontSize="15">BANSAL</text>
              <text className="bgi-text-accent" x="48" y="32" fontFamily="'Inter', sans-serif" fontWeight="700" fontSize="8" letterSpacing="0.05em">GROUP OF INSTITUTES</text>
              <text className="bgi-text-muted" x="48" y="41" fontFamily="'Inter', sans-serif" fontWeight="500" fontSize="7.5" letterSpacing="0.02em">BIRTS BHOPAL</text>
            </svg>
          </div>

          {/* Horizontal Navbar - switches Page Modes */}
          <ul className="bgi-navbar">
            <li className="bgi-nav-item">
              <button 
                className={`bgi-nav-link ${pageMode === 'about' ? 'active-link' : ''}`}
                onClick={() => { setPageMode('about'); handleClearFilters(); }}
                style={{ background: 'none', border: 'none', font: 'inherit', padding: 0 }}
              >
                About BIRTS
              </button>
            </li>
            <li className="bgi-nav-item">
              <button 
                className={`bgi-nav-link ${pageMode === 'academic' ? 'active-link' : ''}`}
                onClick={() => { setPageMode('academic'); handleClearFilters(); }}
                style={{ background: 'none', border: 'none', font: 'inherit', padding: 0 }}
              >
                Academic Faculty
              </button>
            </li>
            <li className="bgi-nav-item">
              <button 
                className={`bgi-nav-link ${pageMode === 'tnp' ? 'active-link' : ''}`}
                onClick={() => { setPageMode('tnp'); handleClearFilters(); }}
                style={{ background: 'none', border: 'none', font: 'inherit', padding: 0 }}
              >
                T&P Placement Cell
              </button>
            </li>
          </ul>
          
          <div className="controls-section">
            <button 
              className="theme-toggle-btn"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
            >
              {theme === 'dark' ? (
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707m12.728 12.728A9 9 0 115.636 5.636a9 9 0 0112.728 12.728z" />
                </svg>
              ) : (
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Title Banner */}
      <section className="hero-banner">
        <h2 className="hero-title">
          {pageMode === 'about' && "Bansal Institute of Research Technology & Science"}
          {pageMode === 'academic' && "BIRTS Faculty Directory"}
          {pageMode === 'tnp' && "BIRTS Training & Placement Cell"}
        </h2>
        <div className="hero-breadcrumbs">
          Home / {pageMode === 'about' && "About BIRTS"}
          {pageMode === 'academic' && "Academics / Faculty Profiles"}
          {pageMode === 'tnp' && "Training & Placements / Trainers"}
          {pageMode === 'about' && aboutSubTab === 'birts' && <span className="accent"> / About College</span>}
          {pageMode === 'about' && aboutSubTab === 'director' && <span className="accent"> / Director's Desk</span>}
        </div>
      </section>

      {/* Main Content Layout */}
      <main className="dashboard-main">
        
        {/* Render mode: ABOUT PAGE */}
        {pageMode === 'about' && (
          <>
            {/* Sidebar menu block matching the BIRTS layout */}
            <aside className="sidebar-filters">
              <div className="sidebar-active-header">
                BIRTS Menu
              </div>
              <div 
                className={`sidebar-menu-item-block ${aboutSubTab === 'birts' ? 'active-blue-block' : ''}`}
                onClick={() => setAboutSubTab('birts')}
              >
                <span>About BIRTS</span>
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
              </div>
              <div 
                className={`sidebar-menu-item-block ${aboutSubTab === 'director' ? 'active-blue-block' : ''}`}
                onClick={() => setAboutSubTab('director')}
              >
                <span>Director's Message</span>
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
              </div>
            </aside>

            {/* About Page Content on the Right */}
            <section className="content-area" style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', padding: '2.5rem', borderRadius: '5px' }}>
              
              {/* sub-tab: BIRTS */}
              {aboutSubTab === 'birts' && (
                <div className="tab-pane">
                  <div className="section-title-wrapper" style={{ borderBottomWidth: '2px' }}>
                    <span style={{ display: 'inline-block', width: '4px', height: '24px', backgroundColor: 'var(--accent-orange)', marginRight: '10px' }}></span>
                    <h3 style={{ fontSize: '1.4rem' }}>About BIRTS College</h3>
                  </div>
                  
                  <p style={{ fontSize: '0.95rem', lineHeight: '1.8', marginBottom: '1.25rem' }}>
                    Bansal Institute of Research & Technology Science (BIRTS), Bhopal, is listed among the top private engineering colleges in Madhya Pradesh. Established in 2008 under the aegis of the Bansal Group of Institutes (BGI), BIRTS focuses on generating outcome-based engineering minds ready to meet challenging industry expectations.
                  </p>
                  <p style={{ fontSize: '0.95rem', lineHeight: '1.8', marginBottom: '1.5rem' }}>
                    Affiliated with Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV) and approved by AICTE, the institute provides premium laboratories, research cells, and state-of-the-art campus amenities. Under the leadership of <strong>Director Prof. Amit Saxena</strong>, BIRTS emphasizes collaborative research projects and regular technical skills development.
                  </p>

                  <div className="director-highlight-card" style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', border: '1px solid var(--border-color)', padding: '1.5rem', borderRadius: '5px', backgroundColor: 'var(--bg-tertiary)', marginTop: '2rem' }}>
                    <div className="avatar-container" style={{ width: '80px', height: '80px' }}>
                      <div className="avatar-inner" style={{ background: directorBirts?.avatarBg, fontSize: '1.75rem' }}>AS</div>
                    </div>
                    <div>
                      <h4 style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-primary)' }}>Director's Corner</h4>
                      <p style={{ fontSize: '0.88rem', fontWeight: '500', color: 'var(--accent-orange)', margin: '0.15rem 0' }}>Prof. Amit Saxena (Director, BIRTS)</p>
                      <p style={{ fontSize: '0.85rem', fontStyle: 'italic', marginBottom: '0.75rem' }}>"Our mission is to foster innovation, design-thinking, and practical software engineering capabilities in every candidate..."</p>
                      <button 
                        className="view-profile-btn" 
                        onClick={() => setActiveFaculty(directorBirts)}
                        style={{ width: 'auto', padding: '0.4rem 1rem', fontSize: '0.8rem' }}
                      >
                        View Director's Portfolio
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* sub-tab: DIRECTOR MESSAGE */}
              {aboutSubTab === 'director' && (
                <div className="tab-pane">
                  <div className="section-title-wrapper" style={{ borderBottomWidth: '2px' }}>
                    <span style={{ display: 'inline-block', width: '4px', height: '24px', backgroundColor: 'var(--accent-orange)', marginRight: '10px' }}></span>
                    <h3 style={{ fontSize: '1.4rem' }}>Director's Message</h3>
                  </div>

                  <div style={{ border: '1px solid var(--border-color)', padding: '2rem', borderRadius: '5px', backgroundColor: 'var(--bg-tertiary)' }}>
                    <div className="avatar-container" style={{ width: '76px', height: '76px', marginBottom: '1.25rem' }}>
                      <div className="avatar-inner" style={{ background: directorBirts?.avatarBg, fontSize: '1.8rem' }}>AS</div>
                    </div>
                    <h4 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-primary)' }}>Prof. Amit Saxena</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--accent-orange)', fontWeight: '600', marginBottom: '1.25rem' }}>Director, BIRTS Bhopal</p>
                    <p style={{ fontSize: '0.95rem', lineHeight: '1.8', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                      "At the Bansal Institute of Research & Technology Science (BIRTS), we lay immense stress on industrial skill alignments. We believe that engineering education must merge deep fundamentals with robust, practical software construction and design frameworks. Technical concepts coupled with competitive placement drills provide our students with the confidence to tackle interview drives and secure outstanding placements. I invite all engineering aspirants to join us in this journey of innovation and excellence."
                    </p>
                    <button className="view-profile-btn" style={{ width: 'auto', padding: '0.5rem 1.5rem' }} onClick={() => setActiveFaculty(directorBirts)}>
                      View Full Academic Portfolio
                    </button>
                  </div>
                </div>
              )}
            </section>
          </>
        )}

        {/* Render mode: ACADEMIC DIRECTORY OR T&P CELL */}
        {pageMode !== 'about' && (
          <>
            {/* Sidebar Controls - Filter Grid */}
            <aside className="sidebar-filters">
              <div className="sidebar-active-header">
                Filter Controls
              </div>

              <div className="sidebar-section">
                <div className="filter-group-title">Search Directory</div>
                <div className="search-input-wrapper">
                  <svg className="search-icon-svg" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <input 
                    type="text" 
                    placeholder="Search name, specialization..." 
                    className="search-input"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              <div className="sidebar-section">
                <div className="filter-group-title">Role / Designation</div>
                <div className="filter-options-list">
                  {allRoles.map((role, index) => {
                    const hasRoleInCategory = facultyData.some(f => f.category === pageMode && f.role === role);
                    if (!hasRoleInCategory) return null;
                    
                    return (
                      <label key={index} className="filter-option-label">
                        <input 
                          type="checkbox" 
                          className="filter-checkbox"
                          checked={selectedRoles.includes(role)}
                          onChange={() => handleRoleToggle(role)}
                        />
                        <span>{role}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="sidebar-section">
                <div className="filter-group-title">Specialization</div>
                <div className="filter-options-list" style={{ maxHeight: '200px', overflowY: 'auto', paddingRight: '0.25rem' }}>
                  {allSpecs.map((spec, index) => (
                    <label key={index} className="filter-option-label">
                      <input 
                        type="checkbox" 
                        className="filter-checkbox"
                        checked={selectedSpecs.includes(spec)}
                        onChange={() => handleSpecToggle(spec)}
                      />
                      <span>{spec}</span>
                    </label>
                  ))}
                </div>
              </div>

              {(searchTerm || selectedRoles.length > 0 || selectedSpecs.length > 0) && (
                <div className="sidebar-section">
                  <button className="clear-filters-btn" onClick={handleClearFilters}>
                    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    <span>Clear Filters</span>
                  </button>
                </div>
              )}
            </aside>

            {/* Content Directory List */}
            <section className="content-area">
              {/* Dynamic Statistics Bar */}
              <StatsDashboard facultyList={sortedFaculty} />

              {/* Cards Grid */}
              {sortedFaculty.length > 0 ? (
                <div className="faculty-grid">
                  {sortedFaculty.map((faculty) => (
                    <FacultyCard 
                      key={faculty.id} 
                      faculty={faculty} 
                      onViewProfile={setActiveFaculty} 
                    />
                  ))}
                </div>
              ) : (
                <div className="no-results">
                  <svg className="no-results-svg" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <h3>No Profiles Found</h3>
                  <p>Try resetting the search terms or clearing your selected filters.</p>
                  <button 
                    className="view-profile-btn" 
                    onClick={handleClearFilters}
                    style={{ width: 'auto', padding: '0.6rem 1.2rem', marginTop: '0.5rem' }}
                  >
                    Clear All Filters
                  </button>
                </div>
              )}
            </section>
          </>
        )}
      </main>

      {/* Floating Detailed Profile Inspector */}
      {activeFaculty && (
        <FacultyModal 
          faculty={activeFaculty} 
          onClose={() => setActiveFaculty(null)} 
        />
      )}
    </div>
  );
}
