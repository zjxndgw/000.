import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { getProjects, matchPayerToProject, uploadPaymentProof, confirmReceipt, currentMnemonic } from '../store'

export default function ProjectList(){
  const [ver, setVer] = useState(0)
  const me = currentMnemonic()
  const projects = getProjects()

  const doMatch = (id)=>{
    const ok = matchPayerToProject(id)
    if(!ok) alert('暂无可用付款人（需要至少 2 个用户）')
    setVer(ver+1)
  }
  const doUpload = async (id)=>{
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'image/*'
    input.onchange = async ()=>{
      const file = input.files[0]
      const reader = new FileReader()
      reader.onload = ()=>{
        uploadPaymentProof(id, reader.result)
        setVer(ver+1)
      }
      reader.readAsDataURL(file)
    }
    input.click()
  }
  const doConfirm = (id)=>{
    confirmReceipt(id)
    setVer(ver+1)
  }

  return (
    <div className="card">
      <h2 style={{marginTop:0}}>项目大厅</h2>
      <p className="badge">管理员项目优先</p>
      <table>
        <thead>
          <tr>
            <th>ID</th><th>发起人</th><th>目标/已收</th><th>当前轮金额</th><th>状态</th><th>操作</th>
          </tr>
        </thead>
        <tbody>
          {projects.map(p=>{
            return (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.isAdminInitiator?'【管理员】':''}{p.initiatorMnemonic.slice(0,10)}...</td>
                <td>{p.received} / {p.target}</td>
                <td>{p.roundAmount ?? '-'}</td>
                <td className="status">{p.status}</td>
                <td style={{display:'flex',gap:8}}>
                  {p.status==='awaiting_match' && <button className="btn" onClick={()=>doMatch(p.id)}>匹配付款人</button>}
                  {p.status==='awaiting_payment' && me===p.payerMnemonic && <>
                    <a className="btn" href={p.alipayQR} download>支付宝码</a>
                    <a className="btn" href={p.wechatQR} download>微信码</a>
                    <button className="btn ok" onClick={()=>doUpload(p.id)}>上传支付凭证</button>
                  </>}
                  {p.status==='awaiting_receipt' && me===p.initiatorMnemonic && <button className="btn ok" onClick={()=>doConfirm(p.id)}>确认收款</button>}
                  {p.status==='completed' && <span className="badge">已完成</span>}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
      <hr/>
      <div>
        <Link className="btn" to="/start">我也要发起项目</Link>
        {!me && <Link className="btn" to="/login">登录参与</Link>}
      </div>
    </div>
  )
}
