import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Front from './component/front/Front';
import Login from './component/login/Login';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Front />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}

export default App;
