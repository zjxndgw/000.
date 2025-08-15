import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Register from './pages/Register'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import StartProject from './pages/StartProject'
import AdminPanel from './pages/AdminPanel'
import ProjectList from './pages/ProjectList'
import './styles.css'

const AppShell = () => {
  return (
    <BrowserRouter>
      <div className="container">
        <header style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:16}}>
          <Link to="/" style={{fontWeight:800,fontSize:20}}>互助上岸平台</Link>
          <nav style={{display:'flex',gap:10}}>
            <Link to="/projects">项目大厅</Link>
            <Link to="/dashboard">我的</Link>
            <Link to="/admin">管理员</Link>
          </nav>
        </header>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/register" element={<Register/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/dashboard" element={<Dashboard/>} />
          <Route path="/start" element={<StartProject/>} />
          <Route path="/projects" element={<ProjectList/>} />
          <Route path="/admin" element={<AdminPanel/>} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
        <footer style={{marginTop:24,textAlign:'center',color:'#94a3b8'}}>管理员发起项目将优先匹配完成 · 演示版</footer>
      </div>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(<AppShell/>)
