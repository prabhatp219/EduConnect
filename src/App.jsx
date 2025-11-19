import { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'

import './style.css'  
import Home from './Home'
import Chat from './Chat'
import Meetings from './Meetings'
import Profile from './Profile'
import Progress from './Progress'
import Login from './Login'
import Users from './Users'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/meetings" element={<Meetings />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="/login" element={<Login />} />
        <Route path="/users" element={<Users />} />
      </Routes>
    </>
  );
}

export default App
