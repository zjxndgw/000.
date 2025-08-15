import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <div className="card">
      <h1 style={{marginTop:0}}>互助上岸平台（演示版）</h1>
      <p>规则：注册获取 12 个助记词 → 登录后可发起众筹项目（默认目标 10000）。上传支付宝/微信收款二维码后，系统为你随机生成 100~200 元匹配金额，并匹配付款人；收款完成后，你将作为付款人随机支付 10~20 元给下一位发起人。</p>
      <p className="badge">管理员发起项目优先匹配完成</p>
      <hr/>
      <div style={{display:'flex',gap:10}}>
        <Link className="btn primary" to="/register">注册</Link>
        <Link className="btn ok" to="/login">登录</Link>
        <Link className="btn" to="/projects">项目大厅</Link>
      </div>
    </div>
  )
}
