import { useState } from 'react'

export default function App() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    boatModel: '',
    size: '',
    message: '',
  })
  const [status, setStatus] = useState('')

  const features = [
    {
      title: 'Custom CNC Cut',
      description: 'Precision-cut EVA flooring for better fit and cleaner installation.',
    },
    {
      title: 'Marine Grade EVA',
      description: 'Non-slip, UV-resistant, shock-absorbing, and built for marine use.',
    },
    {
      title: 'Dealer Support',
      description: 'Built for installers, detail shops, and marine customization businesses.',
    },
  ]

  const faqs = [
    {
      q: 'What boats do you support?',
      a: 'We support fishing boats, pontoons, jet skis, swim platforms, and many common production boat models.',
    },
    {
      q: 'Can I order by boat model?',
      a: 'Yes. For popular models, model-based quoting is possible. For better accuracy, deck measurements or photos help.',
    },
    {
      q: 'Do you support dealers?',
      a: 'Yes. We support dealers, installers, marine shops, and detail businesses.',
    },
  ]

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!form.name.trim() || !form.email.trim()) {
      setStatus('Please fill in your name and email.')
      return
    }

    const subject = encodeURIComponent(`EVA Boat Flooring Inquiry - ${form.boatModel || 'New Lead'}`)
    const body = encodeURIComponent(
      `Name: ${form.name}
Email: ${form.email}
Boat Model / Project Type: ${form.boatModel}
Estimated Size / Sqft: ${form.size}

Project Details:
${form.message}`
    )

    // 把这里换成你的真实邮箱
    const recipient = 'evanxie912@gmail.com'

    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`
    setStatus('Your email app is opening with the inquiry details.')
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-4">
          <div>
            <div className="text-2xl font-bold">OceanDeck EVA</div>
            <div className="text-sm text-slate-400">Custom Marine Flooring</div>
          </div>

          <nav className="hidden items-center gap-6 text-sm md:flex">
            <a href="#products" className="hover:text-slate-300">Products</a>
            <a href="#process" className="hover:text-slate-300">Process</a>
            <a href="#dealers" className="hover:text-slate-300">Dealers</a>
            <a href="#faq" className="hover:text-slate-300">FAQ</a>
            <a
              href="#quote"
              className="rounded-xl bg-white px-4 py-2 font-semibold text-black"
            >
              Get Quote
            </a>
          </nav>
        </div>
      </header>

      <section className="px-8 py-20 text-center">
        <div className="mx-auto max-w-5xl">
          <div className="mb-5 inline-block rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-slate-300">
            Premium EVA Boat Flooring · OEM / Dealer / Retail
          </div>

          <h1 className="mx-auto max-w-4xl text-5xl font-bold leading-tight md:text-7xl">
            Custom EVA boat mats built for grip, comfort, and a premium finish
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-300">
            Marine-grade EVA flooring for boats, jet skis, and swim platforms.
            CNC cut, non-slip, UV resistant, and built for dealers and boat owners.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="#quote"
              className="rounded-2xl bg-white px-6 py-3 font-semibold text-black"
            >
              Request a Quote
            </a>
            <a
              href="#products"
              className="rounded-2xl border border-white/25 px-6 py-3"
            >
              View Products
            </a>
          </div>
        </div>
      </section>

      <section className="px-8 pb-20">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {features.map((item) => (
            <div key={item.title} className="rounded-3xl bg-white/10 p-6">
              <h3 className="text-2xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-slate-300">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="products" className="border-y border-white/10 bg-white/5 px-8 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-3xl">
            <div className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
              Products
            </div>
            <h2 className="text-4xl font-bold">Built for owners, dealers, and marine shops</h2>
            <p className="mt-4 text-slate-300">
              Full deck kits, swim platform mats, PWC traction pads, routed logos,
              and custom cut marine EVA solutions.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {[
              ['Full Deck Kit', 'Custom templated / CNC cut'],
              ['Swim Platform Kit', 'Peel-and-stick backing'],
              ['Jet Ski Mat Set', 'High-grip EVA pattern'],
              ['Logo Routing', 'Custom branding and layered finish'],
            ].map(([title, desc]) => (
              <div key={title} className="rounded-3xl bg-slate-800 p-6">
                <div className="mb-5 h-44 rounded-2xl bg-gradient-to-br from-slate-500 to-slate-700" />
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-slate-300">{desc}</p>
                <a
                  href="#quote"
                  className="mt-5 inline-block rounded-xl border border-white/20 px-4 py-2 text-sm"
                >
                  Ask About This
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="px-8 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
          <div>
            <div className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
              Process
            </div>
            <h2 className="text-4xl font-bold">From boat model to finished EVA flooring</h2>
            <p className="mt-4 text-slate-300">
              Fast quoting, layout confirmation, color selection, CNC cutting,
              and shipment ready for installation.
            </p>
          </div>

          <div className="space-y-4">
            {[
              'Send your boat model, dimensions, or photos.',
              'We confirm layout, thickness, colors, and logo details.',
              'Production is completed with CNC cutting and marine backing.',
              'Install locally or through your dealer / marine shop.',
            ].map((step, index) => (
              <div key={step} className="flex gap-4 rounded-3xl bg-white/10 p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white font-bold text-black">
                  {index + 1}
                </div>
                <div className="pt-2 text-slate-200">{step}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="dealers" className="bg-slate-800 px-8 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
              Dealer Program
            </div>
            <h2 className="text-4xl font-bold">Built for installers and marine customization shops</h2>
            <p className="mt-4 text-slate-300">
              Support dealer inquiries, repeatable production, custom routed logo work,
              and regional reseller opportunities.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <div className="rounded-2xl bg-white/10 px-4 py-3">Repeatable production</div>
              <div className="rounded-2xl bg-white/10 px-4 py-3">Logo routing</div>
              <div className="rounded-2xl bg-white/10 px-4 py-3">Dealer support</div>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-8 text-slate-900">
            <h3 className="text-2xl font-bold">Why dealers work with us</h3>
            <ul className="mt-5 list-disc space-y-3 pl-5 text-slate-700">
              <li>Better fit and cleaner install</li>
              <li>Marine-grade EVA for outdoor use</li>
              <li>Support for common models and custom jobs</li>
              <li>Fast communication and quoting</li>
            </ul>
            <a
              href="#quote"
              className="mt-6 inline-block rounded-2xl bg-slate-900 px-5 py-3 font-semibold text-white"
            >
              Become a Dealer
            </a>
          </div>
        </div>
      </section>

      <section id="faq" className="px-8 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 text-center">
            <div className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
              FAQ
            </div>
            <h2 className="text-4xl font-bold">Common questions</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((item) => (
              <div key={item.q} className="rounded-3xl bg-white/10 p-6">
                <h3 className="text-xl font-semibold">{item.q}</h3>
                <p className="mt-3 text-slate-300">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="quote" className="px-8 pb-20">
        <div className="mx-auto grid max-w-7xl gap-10 rounded-[2rem] bg-gradient-to-br from-slate-800 to-slate-950 p-8 shadow-2xl lg:grid-cols-2 lg:p-12">
          <div>
            <div className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
              Get Started
            </div>
            <h2 className="text-4xl font-bold">Request a quote for your EVA flooring project</h2>
            <p className="mt-4 text-slate-300">
              Fill in your project details and click submit. Your email app will open
              with the inquiry pre-filled.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="grid gap-4">
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Name"
              className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 outline-none placeholder:text-slate-400"
            />
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
              className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 outline-none placeholder:text-slate-400"
            />
            <input
              name="boatModel"
              value={form.boatModel}
              onChange={handleChange}
              placeholder="Boat Model / Project Type"
              className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 outline-none placeholder:text-slate-400"
            />
            <input
              name="size"
              value={form.size}
              onChange={handleChange}
              placeholder="Estimated Size / Sqft"
              className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 outline-none placeholder:text-slate-400"
            />
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell us your size, color, thickness, logo, or dealer requirement"
              className="min-h-[120px] rounded-2xl border border-white/15 bg-white/10 px-4 py-3 outline-none placeholder:text-slate-400"
            />
            <button
              type="submit"
              className="rounded-2xl bg-white px-5 py-3 font-semibold text-slate-900"
            >
              Submit Inquiry
            </button>

            {status ? <p className="text-sm text-slate-300">{status}</p> : null}
          </form>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-slate-950">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-8 py-8 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="text-lg font-bold">OceanDeck EVA</div>
            <div className="text-sm text-slate-400">
              Custom Marine Flooring for Boats, Jet Skis, and Swim Platforms
            </div>
          </div>
          <div className="text-sm text-slate-400">© 2026 OceanDeck EVA. All rights reserved.</div>
        </div>
      </footer>
    </div>
  )
}