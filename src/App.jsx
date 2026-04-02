import { Route, Routes } from 'react-router'
import './App.css'
import Navbar from './components/Navbar'
import Members from './pages/Members'
import Bench from './pages/Bench'
import Requirements from './pages/Requirements'

function App() {

  return (
    <>
      <div className="flex flex-col">
        <Navbar/>
        <main>
          <Routes>
            <Route path="/members" Component={Members}></Route>
            <Route path="/bench" Component={Bench}></Route>
            <Route path="/requirements" Component={Requirements}></Route>
          </Routes>
        </main>
      </div>
    </>
  )
}

export default App
