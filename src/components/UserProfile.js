import React from 'react';

const UserProfile = ({ person }) => {
  return (
    <div className="profile-card" style={{
      border: '1px solid #ccc',
      borderRadius: '10px',
      padding: '20px',
      maxWidth: '400px',
      margin: '0 auto',
      boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
    }}>
      <img 
        src={person.imgSrc} 
        alt={person.fullName} 
        style={{ borderRadius: '50%', width: '150px', height: '150px', objectFit: 'cover' }} 
      />
      <h3>{person.fullName}</h3>
      <h4>{person.profession}</h4>
      <p style={{ color: '#666', lineHeight: '1.5' }}>{person.bio}</p>
    </div>
  );
};

export default UserProfile;