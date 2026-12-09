import React from 'react';
import { Outlet } from 'react-router';
const Courses = () => {
  return (
    <div>
      Courses
      <Outlet />
    </div>
  );
};

export default Courses;
