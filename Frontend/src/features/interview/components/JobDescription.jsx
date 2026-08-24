import React from 'react';

const JobDescription = () => (
  <div className="panel job-desc">
    <div className="panel-header">
      <div className="panel-title">Target Job Description <span className="required">REQUIRED</span></div>
    </div>
    <textarea name="jobDescription" id="jobDescription" placeholder="Paste the full job description here..." />
    <div className="panel-footer">
      <span className="char-count">0 / 5000 chars</span>
      <span className="meta">AI-Powered Strategy Generation · Approx 30s</span>
    </div>
  </div>
);

export default JobDescription;
