import speakers from '@/data/speakers.json'
import { notFound } from 'next/navigation'

export function generateStaticParams(){ return (speakers as any[]).map(s=>({ slug: s.slug })) }

export default function Speaker({ params }:{ params:{ slug:string } }){
  const s = (speakers as any[]).find(p=>p.slug===params.slug)
  if(!s) return notFound()
  return (<main className="container py-6">
    <h1 className="text-3xl font-bold mb-1 text-brand-blue">{s.name}</h1>
    <p className="text-slate-600">{s.affiliation}</p>
    <div className="card mt-3 space-y-2">
      <p>{s.bio}</p>
      <p className="text-slate-600 text-sm">Want to invite more speakers? Edit <kbd>data/speakers.json</kbd>.</p>
    </div>
  </main>)
}
