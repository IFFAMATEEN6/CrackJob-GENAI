import React from 'react';

const ProfileUpload = () => (
  <div className="panel profile-upload">
    <div className="panel-header">
      <div className="panel-title">Your Profile <small className="best">BEST RESULTS</small></div>
    </div>
    <label className="upload-box" htmlFor="resume">
      <div className="upload-inner">
        <div className="upload-icon">⬆️</div>
        <div className="upload-text">Click to upload or drag & drop</div>
        <small className="upload-note">PDF or DOCX (Max 5MB)</small>
      </div>
    </label>
    <input hidden id="resume" type="file" accept=".pdf,.docx" />
  </div>
);

export default ProfileUpload;
