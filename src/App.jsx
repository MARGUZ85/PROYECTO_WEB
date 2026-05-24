import React from 'react';
import { Routes, Route } from 'react-router-dom';
import RootLayout from './layout/RootLayout';
import RootLayoutPrivate from './layout/RootLayoutPrivate';
import Login from './pages/Login';
import Home from './pages/Home';
import HomeAuth from './pages/HomeAuth';
import ListaPersonas from './pages/ListaPersonas';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<Login />} />
        <Route path="/bienvenida" element={<Home />} />
      </Route>

      <Route element={<RootLayoutPrivate />}>
        <Route path="/home" element={<HomeAuth />} />
        <Route path="/personas" element={<ListaPersonas />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;