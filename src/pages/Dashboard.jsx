import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { currentMnemonic, getUsers, getProjects, logout, ADMIN_MNEMONIC } from '../store'

export default function Dashboard(){
  const nav = useNavigate()
  const me = currentMnemonic()
  const users = getUsers()
  if(!me) return <div className="card">未登录。<Link to="/login">去登录</Link></div>
  const user = users[me]
  const myProjects = getProjects().filter(p=>p.initiatorMnemonic===me)

  return (
    <div className="grid">
      <div className="card">
        <div className="kv"><span>当前账户</span><span style={{fontWeight:700}}>{me===ADMIN_MNEMONIC?'【管理员】':''}{me.slice(0,24)}...</span></div>
        <div className="kv"><span>身份</span><span className="badge">{user?.role||'user'}</span></div>
        <div style={{display:'flex',gap:10,marginTop:10}}>
          <Link className="btn primary" to="/start">发起项目</Link>
          <Link className="btn" to="/projects">项目大厅</Link>
          <button className="btn danger" onClick={()=>{logout();nav('/')}}>退出登录</button>
        </div>
      </div>
      <div className="card">
        <h3 style={{marginTop:0}}>我发起的项目</h3>
        {myProjects.length===0 && <p>暂无项目，点击“发起项目”开始。</p>}
        {myProjects.length>0 && (
          <table>
            <thead><tr><th>ID</th><th>进度</th><th>状态</th><th>当前轮金额</th><th>操作</th></tr></thead>
            <tbody>
              {myProjects.map(p=>(
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.received} / {p.target}</td>
                  <td className="status">{p.status}</td>
                  <td>{p.roundAmount??'-'}</td>
                  <td><Link to="/projects">查看</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
