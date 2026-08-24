import React from 'react';

const SelfDescription = () => (
  <div className="panel self-desc">
    <label htmlFor="selfDescription" className="panel-label">Quick Self-Description</label>
    <textarea name="selfDescription" id="selfDescription" placeholder="Briefly describe your experience, key skills, and years of experience..." />
  </div>
);

export default SelfDescription;
