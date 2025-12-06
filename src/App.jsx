import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import serviceAuth from './interaction/auth'
import { login, logout } from './store/authSlice'
import LeftCanvas from './components/left/LeftCanvas.jsx'
import RightCanvas from './components/right/right-canvas.jsx'

function App() {
  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch();

  useEffect(() => {
    serviceAuth.getCurrentUser()
      .then((userData) => {
        if (userData){
          dispatch(login({userData}))
        }
        else{
          dispatch(logout())
        }
      })
      .finally(() => setLoading(false));
  }, [])
  

  return !loading ? (
    <div className= "flex flex-col min-h-screen">
        <main>
          
        </main>
    </div>
  ) : (null);
}

export default App
