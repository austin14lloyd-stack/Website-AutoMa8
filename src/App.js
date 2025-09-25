
import React, { useState } from 'react'
import { motion } from 'framer-motion'

export default function App() {
  const [status, setStatus] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    // honeypot
    if (e.target.botField.value) {
      setStatus('error')
      setMessage('❌ Bot submission detected.')
      return
    }
    setStatus('loading')
    setMessage('')
    const form = new FormData(e.target)
    try {
      const response = await fetch('https://formspree.io/f/mrbybkzl', {
        method: 'POST',
        body: form,
        headers: { Accept: 'application/json' },
      })
      const data = await response.json()
      if (response.ok) {
        setStatus('success')
        setMessage('✅ Request sent! Check your inbox — we’ll reply within 48 hours.')
        e.target.reset()
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else {
        setStatus('error')
        if (data.errors && data.errors.length > 0) {
          setMessage('❌ ' + data.errors.map(err => err.message).join(', '))
        } else {
          setMessage('❌ Something went wrong. Please try again.')
        }
      }
    } catch (err) {
      setStatus('error')
      setMessage('❌ Network error: ' + err.message)
    }
  }

  return (
    <div className="min-h-screen text-white font-sans">
      <header className="bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
        <nav className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src="logo.png" alt="AutoMa8 Logo" className="h-12 w-auto object-contain" />
          </div>

          <div className="hidden md:flex gap-6 items-center text-slate-200">
            <a href="#services" className="hover:text-white">Services</a>
            <a href="#benefits" className="hover:text-white">Benefits</a>
            <a href="#pricing" className="hover:text-white">Pricing</a>
            <a href="#contact" className="px-3 py-2 bg-gradient-to-r from-teal-400 to-pink-500 rounded-md text-slate-900 font-semibold">Get Free Trial</a>
          </div>
        </nav>

        <div className="max-w-6xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-8">
          <div className="md:w-1/2">
            <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6 }} className="text-4xl md:text-5xl font-extrabold leading-tight">
              AutoMa8 — Infinite automation. Instant insights.
            </motion.h1>
            <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8 }} className="mt-6 text-slate-300">
              We turn manual reporting and repetitive processes into automated, reliable systems. Dashboards that update themselves, reports that arrive on time, and processes that just work — freeing your team to focus on decisions.
            </motion.p>

            <div className="mt-8 flex gap-4">
              <a href="#contact" className="px-6 py-3 rounded-md bg-gradient-to-r from-teal-400 to-pink-500 text-slate-900 font-semibold shadow-lg">Start 1-Month Free Trial</a>
              <a href="#services" className="px-6 py-3 rounded-md border border-slate-600 hover:border-slate-400">Explore Services</a>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 text-sm text-slate-300">
              <div className="p-4 bg-slate-800/40 rounded">
                <div className="text-2xl font-bold">40%</div>
                <div className="text-slate-300">Avg. reporting time reduction</div>
              </div>
              <div className="p-4 bg-slate-800/40 rounded">
                <div className="text-2xl font-bold">+20%</div>
                <div className="text-slate-300">Faster decision-making</div>
              </div>
            </div>
          </div>

          <div className="md:w-1/2">
            <div className="bg-gradient-to-br from-slate-800/40 to-slate-700/30 p-6 rounded-2xl shadow-2xl">
              <div className="relative h-72">
                <div className="absolute inset-6 flex flex-col justify-center">
                  <div className="text-3xl font-bold">AutoMa8</div>
                  <div className="mt-3 text-slate-300">Automation • Reporting • Dashboards</div>

                  <div className="mt-6 grid grid-cols-2 gap-4">
                    <div className="p-3 bg-slate-900/40 rounded">
                      <div className="text-sm text-slate-300">Custom Dashboards</div>
                      <div className="font-semibold mt-1">Real-time KPIs</div>
                    </div>
                    <div className="p-3 bg-slate-900/40 rounded">
                      <div className="text-sm text-slate-300">Automated Reports</div>
                      <div className="font-semibold mt-1">Scheduled & Accurate</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-16">
        <section id="services" className="py-8">
          <motion.h2 initial={{ y: 10, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ duration: 0.5 }} className="text-3xl font-bold">Services we offer</motion.h2>
          <p className="mt-3 text-slate-300">From single report automation to enterprise data platforms — we design solutions to save time and improve decisions.</p>

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <ServiceCard title="Automated Reporting" desc="Schedule, automate and distribute reports from your databases and BI tools. Eliminate manual exports and errors." />
            <ServiceCard title="Dashboards & Visualisation" desc="Design and build interactive Power BI / Tableau dashboards that make insights intuitive and actionable." />
            <ServiceCard title="Process Automation" desc="Automate repetitive tasks across systems using SQL jobs, scripts and workflow automation." />
            <ServiceCard title="Data Integration & ETL" desc="Connect and consolidate data from multiple sources into a single reliable source of truth." />
            <ServiceCard title="Data Warehousing" desc="Design scalable data warehouses and data models to support reporting and analytical needs." />
            <ServiceCard title="Training & Governance" desc="Upskill teams, set reporting standards and implement data governance to keep insights trustworthy." />
          </div>
        </section>

        <section id="benefits" className="py-8 bg-slate-900/40 p-6 rounded-lg mt-10">
          <motion.h2 initial={{ y: 10, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ duration: 0.5 }} className="text-3xl font-bold">Why Business Intelligence matters</motion.h2>
          <p className="mt-3 text-slate-300">Modern organisations rely on accurate, timely data. BI turns raw data into decisions — and automation makes those decisions reliable and scalable.</p>

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <BenefitCard title="Faster Decisions" body="Real-time dashboards reduce lag between data and action." />
            <BenefitCard title="Higher Accuracy" body="Automated ETL and validation reduce human error in reports." />
            <BenefitCard title="Scalability" body="Processes that run unattended free technical teams to innovate." />
          </div>
        </section>

        <section id="pricing" className="py-8">
          <h3 className="text-2xl font-bold">Pricing</h3>
          <p className="mt-3 text-slate-300">We design tailored pilots based on your data and goals — contact us for pricing.</p>
          <div className="mt-6">
            <a href="#contact" className="px-5 py-3 bg-gradient-to-r from-teal-400 to-pink-500 rounded-md text-slate-900 font-semibold">Contact us for pricing</a>
          </div>
        </section>

        <section id="contact" className="py-8">
          <h2 className="text-3xl font-bold">Submit a Request</h2>
          <p className="mt-2 text-slate-300">Tell us about your challenge — we'll propose a short pilot to prove the value.</p>

          <form onSubmit={handleSubmit} className="mt-6 grid md:grid-cols-2 gap-6">
            <input type="text" name="botField" className="hidden" tabIndex="-1" autoComplete="off" />
            <input name="name" required placeholder="Your full name" className="p-3 rounded bg-slate-800/50" />
            <input name="email" type="email" required placeholder="Email address" className="p-3 rounded bg-slate-800/50" />
            <input name="company" placeholder="Company (optional)" className="p-3 rounded bg-slate-800/50" />
            <select name="service" className="p-3 rounded bg-slate-800/50">
              <option>Automated Reporting</option>
              <option>Dashboards</option>
              <option>Process Automation</option>
              <option>Data Integration</option>
            </select>
            <textarea name="details" placeholder="Briefly describe your challenge" className="p-3 rounded bg-slate-800/50 md:col-span-2" rows={6}></textarea>
            <div className="md:col-span-2 flex flex-col gap-2">
              <button type="submit" className="px-6 py-3 bg-gradient-to-r from-teal-400 to-pink-500 rounded-md text-slate-900 font-semibold">Submit Request & Claim Free Trial</button>
              {status === 'loading' && <div className="text-slate-400 text-sm">⏳ Sending...</div>}
              {status === 'success' && <div className="text-green-400 text-sm">{message}</div>}
              {status === 'error' && <div className="text-red-400 text-sm">{message}</div>}
            </div>
          </form>
        </section>
      </main>

      <footer className="border-t border-slate-800/60 mt-12 py-8">
        <div className="max-w-6xl mx-auto px-6 text-slate-400 flex flex-col md:flex-row justify-between">
          <div>
            <div className="font-semibold">AutoMa8</div>
            <div className="text-sm">Automation • Reporting • Insights</div>
          </div>
          <div className="mt-4 md:mt-0 text-sm">Contact: hello@automa8.com • Durban, South Africa</div>
        </div>
      </footer>
    </div>
  )
}

function ServiceCard({ title, desc }) {
  return (
    <motion.div whileHover={{ y: -6 }} className="p-6 bg-slate-800/30 rounded-lg">
      <div className="text-xl font-semibold">{title}</div>
      <div className="mt-2 text-slate-300">{desc}</div>
    </motion.div>
  )
}

function BenefitCard({ title, body }) {
  return (
    <div className="p-6 bg-slate-800/30 rounded-lg">
      <div className="text-lg font-semibold">{title}</div>
      <div className="mt-2 text-slate-300">{body}</div>
    </div>
  )
}
