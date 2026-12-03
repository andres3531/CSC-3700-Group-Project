import { Routes, Route } from 'react-router-dom'
import NavBar from "./components/NavBar.jsx";
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import LoginPage from './pages/LoginPage'
import RequireAuth from './components/RequireAuth'
import './App.css'

function App() {
    return (
        <>
            <NavBar />
            <Routes>
                <Route path="/" element={<RequireAuth><HomePage /></RequireAuth>}/>
                <Route path="/about" element={<AboutPage />} />
                <Route path="/login" element={<LoginPage />} />
            </Routes>
        </>
    )
}

export default App