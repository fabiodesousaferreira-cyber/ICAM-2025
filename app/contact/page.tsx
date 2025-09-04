'use client'
import { useState } from 'react'
export const metadata = { title: 'Contact • ICAM 2025' }
export default function Contact(){
  const [msg,setMsg]=useState<string|null>(null)
  const submit=async(e:React.FormEvent)=>{
    e.preventDefault()
    const form = e.target as HTMLFormElement
    const data = Object.fromEntries(new FormData(form).entries())
    const r = await fetch('/api/contact',{ method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data)})
    const j = await r.json()
    setMsg(j.ok ? 'Thanks! We will get back to you shortly.' : 'Something went wrong.')
    form.reset()
  }
  return (<main className="container py-6">
    <h1 className="text-3xl font-bold mb-3 text-brand-blue">Contact</h1>
    <form className="card space-y-3" onSubmit={submit}>
      <div className="form-row">
        <div><label>Name</label><input name="name" required/></div>
        <div><label>Email</label><input type="email" name="email" required/></div>
      </div>
      <div><label>Message</label><textarea name="message" rows={5} required/></div>
      <button className="btn btn-blue" type="submit">Send Message</button>
      {msg && <div className="alert alert-ok">{msg}</div>}
      <p className="text-slate-600 text-sm">Or email us at <b>info@icam2025.org</b></p>
    </form>
  </main>)
}
