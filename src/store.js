// Simple localStorage store and matching logic with admin-priority
export const ADMIN_MNEMONIC = 'submit bounce swift ski lumber undo never party series grab leave anchor'

const LS_USERS = 'mh_users'
const LS_PROJECTS = 'mh_projects'
const LS_CURRENT = 'mh_current'

export function getUsers(){
  return JSON.parse(localStorage.getItem(LS_USERS)||'{}')
}
export function setUsers(u){
  localStorage.setItem(LS_USERS, JSON.stringify(u))
}
export function upsertUser(mnemonic, data){
  const u = getUsers()
  u[mnemonic] = { ...(u[mnemonic]||{}), ...data }
  setUsers(u)
}

export function getProjects(){
  return JSON.parse(localStorage.getItem(LS_PROJECTS)||'[]')
}
export function setProjects(p){
  localStorage.setItem(LS_PROJECTS, JSON.stringify(p))
}

export function currentMnemonic(){
  return localStorage.getItem(LS_CURRENT)||''
}
export function loginWithMnemonic(m){
  const users = getUsers()
  if(!users[m]) return false
  localStorage.setItem(LS_CURRENT, m)
  return true
}
export function logout(){
  localStorage.removeItem(LS_CURRENT)
}

export function registerNewUser(m){
  const users = getUsers()
  users[m] = users[m] || { id: Date.now().toString(), role: (m===ADMIN_MNEMONIC?'admin':'user'), projects: [] }
  setUsers(users)
  return users[m]
}

export function randomAmount(min, max){
  return Math.floor(Math.random()*(max-min+1))+min
}

// Create new project from initiator
export function createProject({initiatorMnemonic, target=10000, alipayQR, wechatQR}){
  const p = getProjects()
  const project = {
    id: 'p'+Date.now(),
    initiatorMnemonic,
    isAdminInitiator: initiatorMnemonic===ADMIN_MNEMONIC,
    target, received: 0,
    alipayQR, wechatQR,
    // current matching round
    roundAmount: randomAmount(100,200),
    payerMnemonic: null,
    paymentProof: null,
    status: 'awaiting_match', // awaiting_match -> awaiting_payment -> awaiting_receipt -> completed
    history: []
  }
  p.push(project)
  setProjects(p)
  return project
}

// Find next project to fund, admin priority
export function findNextProjectNeedingFunds(excludeMnemonic=null){
  const p = getProjects()
  // filter needing funds
  const needing = p.filter(x=>x.received < x.target)
  // sort: admin first then FIFO by id/time
  needing.sort((a,b)=>{
    if(a.isAdminInitiator!==b.isAdminInitiator) return a.isAdminInitiator? -1 : 1
    return a.id.localeCompare(b.id)
  })
  // optionally exclude initiator if needed
  for(const proj of needing){
    if(excludeMnemonic && proj.initiatorMnemonic===excludeMnemonic) continue
    return proj
  }
  return null
}

// Match a payer to a project
export function matchPayerToProject(projectId){
  const users = getUsers()
  const allMnemonics = Object.keys(users)
  const projects = getProjects()
  const project = projects.find(x=>x.id===projectId)
  if(!project) throw new Error('project not found')
  // pick first available payer who is not the initiator; prefer non-admin to pay admin projects
  let candidates = allMnemonics.filter(m=>m!==project.initiatorMnemonic)
  if(project.isAdminInitiator){
    // prefer non-admin first
    const nonAdmins = candidates.filter(m=>m!==ADMIN_MNEMONIC)
    if(nonAdmins.length) candidates = nonAdmins
  }
  if(candidates.length===0) return false
  project.payerMnemonic = candidates[0]
  project.status = 'awaiting_payment'
  setProjects(projects)
  return true
}

export function uploadPaymentProof(projectId, proofDataUrl){
  const projects = getProjects()
  const project = projects.find(x=>x.id===projectId)
  if(!project) throw new Error('not found')
  project.paymentProof = proofDataUrl
  project.status = 'awaiting_receipt'
  setProjects(projects)
}

export function confirmReceipt(projectId){
  const projects = getProjects()
  const project = projects.find(x=>x.id===projectId)
  if(!project) throw new Error('not found')
  // update received
  project.received += project.roundAmount
  project.history.push({ amount: project.roundAmount, payer: project.payerMnemonic, ts: Date.now() })
  // after receipt, create follow-up payment where initiator becomes payer (10~20)
  const followAmount = randomAmount(10,20)
  // choose next project (admin priority), excluding current initiator
  const nextProj = findNextProjectNeedingFunds(project.initiatorMnemonic)
  if(nextProj){
    // create a synthetic sub-transaction (not a separate project) recorded on nextProj as incoming task
    nextProj.history.push({ amount: followAmount, payer: project.initiatorMnemonic, to: nextProj.initiatorMnemonic, type:'follow', ts: Date.now() })
    nextProj.received += followAmount // for demo we auto-apply follow payment
  }
  // prepare next round or finish
  if(project.received >= project.target){
    project.status = 'completed'
  }else{
    project.roundAmount = Math.min(randomAmount(100,200), project.target - project.received)
    project.payerMnemonic = null
    project.paymentProof = null
    project.status = 'awaiting_match'
  }
  setProjects(projects)
}

export function dataUrlFromFile(file){
  return new Promise((resolve)=>{
    const reader = new FileReader()
    reader.onload = ()=> resolve(reader.result)
    reader.readAsDataURL(file)
  })
}
