// src/components/Drawer.jsx
import React from 'react';
import './Drawer.css'; // CSS animation styles

const Drawer = ({ isOpen, onClose, children }) => {
  return (
    <>
      <div className={`drawer-overlay ${isOpen ? 'open' : ''}`} onClick={onClose}></div>
      <div className={`drawer ${isOpen ? 'open' : ''}`}>
        <button className="close-btn" onClick={onClose}>×</button>
        {children}
      </div>
    </>
  );
};

export default Drawer;
