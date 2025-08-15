import React, { useState } from 'react'
import { getProjects, currentMnemonic, ADMIN_MNEMONIC, matchPayerToProject } from '../store'

export default function AdminPanel(){
  const me = currentMnemonic()
  const [ver,setVer] = useState(0)
  if(me!==ADMIN_MNEMONIC) return <div className="card">仅管理员可访问。</div>
  const projects = getProjects().sort((a,b)=>{
    if(a.isAdminInitiator!==b.isAdminInitiator) return a.isAdminInitiator? -1: 1
    return a.id.localeCompare(b.id)
  })
  const doForceMatch = (id)=>{
    const ok = matchPayerToProject(id)
    if(!ok) alert('暂无可用付款人')
    setVer(ver+1)
  }
  return (
    <div className="card">
      <h2 style={{marginTop:0}}>管理员面板</h2>
      <p>管理员可优先推动自己的项目匹配。</p>
      <table>
        <thead><tr><th>ID</th><th>是否管理员发起</th><th>状态</th><th>操作</th></tr></thead>
        <tbody>
          {projects.map(p=>(
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.isAdminInitiator?'是':'否'}</td>
              <td>{p.status}</td>
              <td>{p.status==='awaiting_match' && <button className="btn warn" onClick={()=>doForceMatch(p.id)}>优先匹配</button>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
