import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { currentMnemonic, createProject, dataUrlFromFile } from '../store'

export default function StartProject(){
  const me = currentMnemonic()
  const nav = useNavigate()
  const [alipay,setAlipay] = useState(null)
  const [wechat,setWechat] = useState(null)
  const [target,setTarget] = useState(10000)

  if(!me) return <div className="card">未登录。</div>

  const onSubmit = async ()=>{
    if(!alipay || !wechat){ alert('请上传支付宝与微信二维码'); return }
    const proj = createProject({ initiatorMnemonic: me, target: Number(target), alipayQR: alipay, wechatQR: wechat })
    alert('已创建项目 '+proj.id+'，当前匹配金额：'+proj.roundAmount+'。请前往项目大厅等待匹配。')
    nav('/projects')
  }

  const onFile = async (file, setter)=>{
    if(!file) return
    const url = await dataUrlFromFile(file)
    setter(url)
  }

  return (
    <div className="card">
      <h2 style={{marginTop:0}}>发起项目</h2>
      <div className="grid two">
        <div>
          <label>目标金额（默认 10000）</label>
          <input type="number" value={target} min="1000" step="100" onChange={e=>setTarget(e.target.value)} />
          <p className="muted">系统每轮随机匹配 100~200 元。</p>
        </div>
        <div>
          <label>支付宝收款二维码</label>
          <input type="file" accept="image/*" onChange={e=>onFile(e.target.files[0], setAlipay)} />
          {alipay && <img className="qr" src={alipay} alt="alipay" />}
        </div>
        <div>
          <label>微信收款二维码</label>
          <input type="file" accept="image/*" onChange={e=>onFile(e.target.files[0], setWechat)} />
          {wechat && <img className="qr" src={wechat} alt="wechat" />}
        </div>
      </div>
      <hr/>
      <button className="btn primary" onClick={onSubmit}>提交并进入匹配</button>
    </div>
  )
}
