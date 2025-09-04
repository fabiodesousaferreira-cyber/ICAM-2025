'use client'
import { useState } from 'react'
export const metadata = { title: 'Registration • ICAM 2025' }
export default function Registration(){
  const [msg,setMsg]=useState<string|null>(null)
  const submit=async(e:React.FormEvent)=>{
    e.preventDefault()
    const form = e.target as HTMLFormElement
    const data = Object.fromEntries(new FormData(form).entries())
    const r = await fetch('/api/register',{ method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data)})
    const j = await r.json()
    setMsg(j.ok ? 'Thank you! We received your registration.' : 'Something went wrong.')
    form.reset()
  }
  return (<main className="container py-6">
    <h1 className="text-3xl font-bold mb-3 text-brand-blue">Registration</h1>
    <form className="card space-y-3" onSubmit={submit}>
      <div className="form-row">
        <div><label>First Name</label><input name="firstName" required/></div>
        <div><label>Last Name</label><input name="lastName" required/></div>
      </div>
      <div className="form-row">
        <div><label>Email</label><input type="email" name="email" required/></div>
        <div><label>Affiliation</label><input name="affiliation" required/></div>
      </div>
      <div className="form-row">
        <div><label>Country</label><input name="country"/></div>
        <div><label>Category</label><select name="category"><option>Academic</option><option>Student</option><option>Industry</option></select></div>
      </div>
      <div><label>Notes</label><textarea name="notes" rows={3}/></div>
      <button className="btn btn-blue" type="submit">Submit Registration</button>
      {msg && <div className="alert alert-ok">{msg}</div>}
      <p className="text-slate-600 text-sm">* For payments, we’ll follow up by email.</p>
    </form>
  </main>)
}
