import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import Settings from './pages/Settings';
import About from './pages/About';
import { useEffect } from 'react';
import { useStore } from './store/useStore';

function App() {
  const theme = useStore((state) => state.theme);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return (
    <>
      <Routes>
        <Route element={<Layout></Layout>}>
          <Route
            path="/"
            element={<Navigate to="/dashboard" replace></Navigate>}
          ></Route>
          <Route path="/dashboard" element={<Dashboard />}></Route>
          <Route path="/tasks" element={<Tasks />}></Route>
          <Route path="/settings" element={<Settings />}></Route>
          <Route path="/about" element={<About />}></Route>
        </Route>
      </Routes>
    </>
  );
}

export default App;
