import React from 'react';

const Profiles = ({ name, weight }) => {
  return (
    <div>
      <p><strong>Profile</strong></p>
      <p>Name: {name}</p>
      <p>Weight: {weight}</p>
    </div>
  );
};

export default Profiles;