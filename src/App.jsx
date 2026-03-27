import React, { useEffect } from 'react'
import AppRouter from './router/AppRouter.jsx'
import { useAuth } from './features/auth/hooks/useAuth'

const App = () => {
  const { checkUserAuth, setAppInitialized } = useAuth();

  useEffect(() => {
    const hasToken = localStorage.getItem('accessToken');
    if (hasToken) {
      checkUserAuth().unwrap().catch(() => {
        setAppInitialized(true);
      });
    } else {
      setAppInitialized(true);
    }
  }, [checkUserAuth, setAppInitialized]);

  return (
    <>
       <AppRouter/>
    </>
  )
}

export default App