import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getUsers, loginWithMnemonic, ADMIN_MNEMONIC } from '../store'

export default function Login(){
  const [mnemonic,setMnemonic] = useState('')
  const navigate = useNavigate()
  const onLogin = ()=>{
    const ok = loginWithMnemonic(mnemonic)
    if(ok) navigate('/dashboard'); else alert('助记词不正确或未注册')
  }
  const quickAdmin = ()=>{
    // ensure admin exists
    const u = getUsers()
    if(!u[ADMIN_MNEMONIC]){
      u[ADMIN_MNEMONIC] = { id: 'admin', role:'admin', projects: [] }
      localStorage.setItem('mh_users', JSON.stringify(u))
    }
    setMnemonic(ADMIN_MNEMONIC)
  }
  return (
    <div className="card">
      <h2 style={{marginTop:0}}>登录</h2>
      <p>输入 12 个助记词即可登录。</p>
      <textarea rows={3} value={mnemonic} onChange={e=>setMnemonic(e.target.value)} placeholder="请输入 12 个助记词" />
      <div style={{display:'flex',gap:10,marginTop:10}}>
        <button className="btn ok" onClick={onLogin}>登录</button>
        <button className="btn" onClick={quickAdmin}>使用管理员助记词</button>
      </div>
    </div>
  )
}
