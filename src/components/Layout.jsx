import React from 'react';
import Sidebar from './Sidebar';
import './Layout.css';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div className="d-flex" style={{ height: '100vh', overflow: 'hidden' }}>
      <Sidebar />
      <div className="flex-grow-1 overflow-auto bg-light">
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;
