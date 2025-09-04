import Image from 'next/image'
import Link from 'next/link'
import Section from '@/components/Section'

export default function Page(){
  return (
    <main>
      <header className="hero-gradient">
        <div className="container py-14 text-center">
          <h1 className="text-5xl font-extrabold mb-2">ICAM 2025</h1>
          <p className="text-xl opacity-95">International Conference on Advanced Materials</p>
          <p className="italic opacity-95 mt-1">“Innovations in Materials for Sustainable Technologies”</p>
          <div className="mt-3"><span className="badge">Dec 15–19, 2025 • Da Nang, Vietnam</span></div>
          <div className="flex gap-3 justify-center mt-4 flex-wrap">
            <Link className="btn btn-primary" href="/registration">Register</Link>
            <Link className="btn btn-ghost" href="/submissions">Submit Abstract</Link>
            <a className="btn btn-ghost" href="/ICAM2025_Brochure.pdf" download>Download Brochure</a>
            <a className="btn btn-ghost" href="/icam2025.ics" download>Add to Calendar</a>
          </div>
        </div>
      </header>

      <section className="container grid md:grid-cols-2 gap-4 -mt-8">
        <Section title="Program at a Glance">
          <ul className="list-disc pl-5 space-y-1">
            <li><b>Dec 15:</b> Arrival • Registration • Welcome Reception</li>
            <li><b>Dec 16:</b> Opening • Keynotes • Symposia • Posters</li>
            <li><b>Dec 17:</b> Workshops (XPS, ToF‑SIMS, TEM) • Orals</li>
            <li><b>Dec 18:</b> Industry 4.0 Panel • Tech Transfer • Tours</li>
            <li><b>Dec 19:</b> Final Keynote • Awards • Closing</li>
          </ul>
        </Section>
        <Section title="Venue & Travel">
          <p>Da Nang International Convention Center • Near DAD airport • Beachfront hotels nearby.</p>
          <div className="mt-2">
            <Image className="rounded" src="/assets/danang.jpg" alt="Da Nang city" width={1200} height={800} />
          </div>
        </Section>
      </section>

      <section className="container my-6">
        <div className="card flex items-center justify-between gap-3">
          <div>
            <h2 className="h2">Stay in the loop</h2>
            <p className="text-slate-600">Get program updates and deadlines in your inbox.</p>
          </div>
          <form className="flex gap-2" action="/api/newsletter" method="POST">
            <input name="email" type="email" placeholder="you@example.com" required className="border-slate-300 rounded-lg px-3 py-2"/>
            <button className="btn btn-blue" type="submit">Subscribe</button>
          </form>
        </div>
      </section>
    </main>
  )
}
