import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import AdminPanel from './components/AdminPanel.jsx';
import './styles.css';

function Root() {
  const [route, setRoute] = useState(currentRoute);
  useEffect(() => {
    const onNav = () => setRoute(currentRoute());
    window.addEventListener('popstate', onNav);
    window.addEventListener('hashchange', onNav);
    return () => { window.removeEventListener('popstate', onNav); window.removeEventListener('hashchange', onNav); };
  }, []);
  return route === 'admin' ? <AdminPanel/> : <App/>;
}

function currentRoute() {
  const path = window.location.pathname.replace(/\/+$/, '');
  if (path === '/admin') return 'admin';
  return 'site';
}

createRoot(document.getElementById('root')).render(<React.StrictMode><Root/></React.StrictMode>);
