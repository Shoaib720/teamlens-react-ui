import { Route, Routes } from 'react-router'
import './App.css'
import Navbar from './components/Navbar'
import Members from './pages/Members'
import Requirements from './pages/Requirements'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import ProtectedRoute from './components/ProtectedRoute'

function App() {

  return (
    <>
      <div className="flex flex-col">
        <main>
          <Routes>
            <Route path='/login' element={<Login/>}></Route>
            <Route
              path='/*'
              element={
                <ProtectedRoute>
                  <div className="flex flex-col">
                    <Navbar />
                    <main>
                      <Routes>
                        <Route path="/dashboard" element={<Dashboard/>}></Route>
                        <Route path="/members" element={<Members />} />
                        <Route path="/requirements" element={<Requirements />} />
                      </Routes>
                    </main>
                  </div>
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>
      </div>
    </>
  )
}

export default App
