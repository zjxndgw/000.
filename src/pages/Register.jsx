import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { registerNewUser } from '../store'

const wordsList = ["apple","banana","cat","dog","elephant","fish","grape","house","ice","jungle","kite","lion","moon","note","orange","pen","queen","river","sun","tree","umbrella","village","wolf","xray","yarn","zebra"]

function generateMnemonic(){
  const out = []
  for(let i=0;i<12;i++){
    out.push(wordsList[Math.floor(Math.random()*wordsList.length)])
  }
  return out.join(' ')
}

export default function Register(){
  const [mnemonic,setMnemonic] = useState('')
  const navigate = useNavigate()

  const onGen = ()=> setMnemonic(generateMnemonic())
  const onSave = ()=> {
    if(!mnemonic){ alert('请先生成助记词'); return }
    registerNewUser(mnemonic)
    alert('注册成功！请妥善保存助记词：\n' + mnemonic)
    navigate('/login')
  }

  return (
    <div className="card">
      <h2 style={{marginTop:0}}>注册</h2>
      <p>点击下方按钮生成 12 个随机助记词，并在本地注册账号（演示环境保存在浏览器）。</p>
      <div style={{display:'flex',gap:10,marginBottom:10}}>
        <button className="btn primary" onClick={onGen}>生成助记词</button>
        <button className="btn ok" onClick={onSave}>保存并注册</button>
      </div>
      <textarea rows={3} value={mnemonic} onChange={e=>setMnemonic(e.target.value)} placeholder="这里会显示/粘贴您的 12 个助记词" />
    </div>
  )
}
