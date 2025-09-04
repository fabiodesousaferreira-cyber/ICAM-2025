'use client'
import { useState } from 'react'
export const metadata = { title: 'Submissions • ICAM 2025' }
export default function Submissions(){
  const [msg,setMsg]=useState<string|null>(null)
  const submit=async(e:React.FormEvent)=>{
    e.preventDefault()
    const form = e.target as HTMLFormElement
    const data = Object.fromEntries(new FormData(form).entries())
    const r = await fetch('/api/abstract',{ method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data)})
    const j = await r.json()
    setMsg(j.ok ? 'Abstract sent! We’ll email confirmation shortly.' : 'Something went wrong.')
    form.reset()
  }
  return (<main className="container py-6">
    <h1 className="text-3xl font-bold mb-3 text-brand-blue">Submissions</h1>
    <div className="card space-y-2">
      <p>Submit your abstract (max 300 words). Attachments can be emailed to <b>submissions@icam2025.org</b> with your title.</p>
      <form className="space-y-3" onSubmit={submit}>
        <div className="form-row">
          <div><label>Presenter Name</label><input name="name" required/></div>
          <div><label>Email</label><input type="email" name="email" required/></div>
        </div>
        <div><label>Affiliation</label><input name="affiliation" required/></div>
        <div><label>Title</label><input name="title" required/></div>
        <div><label>Track</label><select name="track">
          <option>Energy Materials</option><option>Coatings</option><option>Nanotechnology & 2D</option>
          <option>Polymers & Biomaterials</option><option>Sustainability</option><option>Modeling & AI</option>
        </select></div>
        <div><label>Abstract (max 300 words)</label><textarea name="abstract" rows={6} required/></div>
        <button className="btn btn-blue" type="submit">Submit Abstract</button>
        {msg && <div className="alert alert-ok">{msg}</div>}
      </form>
    </div>
  </main>)
}
