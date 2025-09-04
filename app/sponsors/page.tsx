export const metadata = { title: 'Sponsors • ICAM 2025' }
export default function Sponsors(){
  const tiers = [
    ['Platinum',['Hitachi','BASF']],
    ['Gold',['AkzoNobel','Dow']],
    ['Academic',['Vietnam National University','University of Da Nang']],
    ['Societies',['Materials Research Society (MRS)']]
  ]
  return (<main className="container py-6">
    <h1 className="text-3xl font-bold mb-3 text-brand-blue">Sponsors & Partners</h1>
    <div className="grid md:grid-cols-2 gap-3">
      {tiers.map(([t,items])=> (
        <div className="card" key={t as string}>
          <h2 className="h2">{t as string}</h2>
          <div className="flex flex-wrap gap-3">
            {(items as string[]).map(n=> (
              <div key={n} className="flex items-center gap-2 border border-slate-200 rounded-xl px-3 py-2">
                <img src="/brand/sponsor.svg" width="24" height="24" alt="" />
                <span>{n}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </main>)
}
