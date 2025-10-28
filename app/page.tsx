export default function Home() {
  const calendly = "https://calendly.com/kennedy-klinus/30min?month=2025-10";
  const email = "mailto:kennedy@klinus.org";
  const phone = "tel:+1-202-779-6035";

  const services = [
    "Help Desk (Remote + On-Site): Fast fixes keep your team productive and billable hours intact.",
    "Hardware & Network Setup: Routers, switches, workstations, and printers optimized for speed and security.",
    "Printer Management: We provide and maintain printers so staff focus on work, not paper jams.",
    "Email Security & Phishing Protection: Block threats before they hit inboxes and train staff to avoid mistakes.",
    "Device Encryption: Protects sensitive data if devices are lost or stolen.",
    "Automated Backups: Local + cloud storage with quick restore to prevent data loss.",
    "Disaster Recovery Plans: Tested strategies to recover fast after ransomware, hardware failure, or disasters.",
  ];

  const reviews = [
    {
      firm: "Harper & Cole, LLP",
      quote:
        "KLINUS made everything about our computer systems easier. They set things up so our files are safe, and we don’t have to worry about anything getting lost. Anytime we call, they pick up and fix things quickly.",
    },
    {
      firm: "Langston Law Group",
      quote:
        "Our office used to have constant computer issues until we brought in KLINUS. They organized everything, made our systems faster, and made sure everyone could work without interruptions. Excellent service.",
    },
    {
      firm: "Carter Legal Advisors",
      quote:
        "The KLINUS team is professional, patient, and always on time. They helped us move everything to a more secure setup and explained it in plain English. We finally feel confident our client information is safe.",
    },
    {
      firm: "Sinclair & Greene Attorneys",
      quote:
        "We’re not tech experts, so having KLINUS handle all of that for us has been a huge relief. They keep our computers running smoothly and take care of issues before they turn into big problems.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Sticky translucent header */}
      <header className="sticky top-0 z-50 border-b border-black/5 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          <div className="flex items-center gap-3">
            <div aria-hidden className="flex h-8 w-8 items-center justify-center rounded bg-black text-white text-base font-extrabold font-kmark">K</div>
            <span className="text-xl font-logo font-extrabold tracking-tight">KLINUS</span>
          </div>
          <nav className="hidden gap-6 text-sm text-black/70 md:flex">
            <a href="#services" className="hover:text-black">Services</a>
            <a href="#why" className="hover:text-black">Why KLINUS</a>
            <a href="#reviews" className="hover:text-black">Reviews</a>
            <a href="#contact" className="hover:text-black">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <a href={calendly} className="rounded-full bg-black px-4 py-2 text-white text-sm font-semibold hover:opacity-90">Book</a>
            <a href={phone} className="px-3 py-2 text-sm font-semibold text-black hover:underline">Call</a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-6 pb-24 pt-16 md:pb-32 md:pt-24">
          <h1 className="max-w-4xl text-5xl font-semibold leading-[1.08] tracking-tight md:text-6xl">
            Secure Tech, Confident Cases
          </h1>
          <p className="mt-4 max-w-3xl text-xl text-black/80">
            KLINUS – Law Firm IT & Cybersecurity
          </p>
          <p className="mt-6 max-w-3xl text-[17px] leading-7 text-black/70">
            At KLINUS, we deliver complete IT solutions tailored for law firms. From network setup to cybersecurity, backups, and disaster recovery, we keep your systems secure and available, your data safe, and your team productive.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href={calendly} className="rounded-full bg-black px-6 py-3 text-white font-semibold hover:opacity-90">Book a Consultation</a>
            <a href={phone} className="px-4 py-3 font-semibold text-black hover:underline">Call Us</a>
          </div>
        </section>

        {/* Services (simple list, no cards) */}
        <section id="services" className="border-t border-black/5">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="text-3xl font-semibold tracking-tight">Services</h2>
            <p className="mt-3 max-w-2xl text-black/70">Law Firms of All Sizes</p>
            <div className="mt-8 grid gap-x-10 gap-y-3 sm:grid-cols-2">
              {services.map((s) => (
                <div key={s} className="text-[17px] leading-7 text-black/80">
                  — {s}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why KLINUS */}
        <section id="why" className="border-t border-black/5">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="text-3xl font-semibold tracking-tight">Why Choose KLINUS</h2>
            <h3 className="mt-3 text-xl font-semibold">Enterprise-Grade IT, Without the Enterprise Price Tag</h3>
            <p className="mt-6 max-w-4xl text-[17px] leading-7 text-black/80">
              At KLINUS, we understand that every minute of downtime costs your law firm money — in missed billable hours and disrupted cases. We deliver enterprise-grade IT security and support at rates that beat traditional providers, ensuring your team stays focused on clients and casework — not tech headaches. With KLINUS, you get proactive monitoring, airtight security, and fast response times, all designed to protect your reputation, revenue, and compliance.
            </p>
          </div>
        </section>

        {/* Proactive Monitoring CTA (full-bleed black) */}
        <section className="border-t border-black/5 bg-black text-white">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="text-3xl font-semibold tracking-tight">Stop Losing Billable Hours to Tech Problems</h2>
            <h3 className="mt-2 text-lg font-semibold">Proactive IT Monitoring & Rapid Response</h3>
            <p className="mt-6 max-w-4xl text-[17px] leading-7 text-white/85">
              Every minute your systems are down, your law firm loses revenue in missed billable hours and disrupted cases. Our 24/7 monitoring spots issues before they disrupt your work. And if something does go wrong, our rapid response team gets you back online fast, eliminating costly redundancies and preventing data loss.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href={calendly} className="rounded-full bg-white px-6 py-3 text-black font-semibold hover:opacity-90">Schedule a Consultation</a>
              <a href={email} className="px-4 py-3 font-semibold hover:underline">Email Us</a>
            </div>
          </div>
        </section>

        {/* About */}
        <section className="border-t border-black/5">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="text-3xl font-semibold tracking-tight">About Us</h2>
            <p className="mt-6 max-w-4xl text-[17px] leading-7 text-black/80">
              KLINUS is a managed service provider specializing in cybersecurity and secure IT solutions for law firms. We focus on redundancy and availability, ensuring your legal tools and files are ready whenever you need them. From troubleshooting everyday issues with your computers or printers to keeping your backups safe and defending against cyberattacks, we handle it all.
            </p>
            <div className="mt-8">
              <a href={calendly} className="px-4 py-3 font-semibold text-black hover:underline">Get Services Now</a>
            </div>
          </div>
        </section>

        {/* Serving Law Firms */}
        <section className="border-t border-black/5">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="text-3xl font-semibold tracking-tight">Serving Law Firms</h2>
            <p className="mt-6 max-w-3xl text-[17px] leading-7 text-black/80">
              Law Firms – We keep your case files accessible, protect client data, ensure compliance, and stop tech headaches that eat into billable hours.
            </p>
          </div>
        </section>

        {/* Reviews (minimal cards) */}
        <section id="reviews" className="border-t border-black/5">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="text-3xl font-semibold tracking-tight">Reviews</h2>
            <ul className="mt-8 grid gap-10 md:grid-cols-2">
              {reviews.map((r) => (
                <li key={r.firm} className="rounded-2xl border border-black/10 p-6">
                  <div className="text-2xl">⚖️</div>
                  <blockquote className="mt-4 text-[17px] leading-7 text-black/80">“{r.quote}”</blockquote>
                  <div className="mt-4 text-sm font-semibold text-black/70">— {r.firm}</div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-black/5">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="text-3xl font-semibold tracking-tight">Contact</h2>
            <p className="mt-2 text-black/70">Your Systems Always On</p>
            <p className="mt-6 max-w-3xl text-[17px] leading-7 text-black/80">
              We make sure your technology works for your law firm, not against it. Whether it's preventing downtime so you never miss a court deadline, fixing issues before they snowball, or keeping your client data secure and compliant, our job is to keep your firm running so you can focus on winning cases. No IT jargon, just results.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href={email} className="rounded-full bg-black px-6 py-3 text-white font-semibold hover:opacity-90">Email Us</a>
              <a href={phone} className="px-4 py-3 font-semibold text-black hover:underline">Call Us</a>
            </div>
            <address className="mt-6 not-italic text-black/60">
              9701 Apollo Drive, Suite 100, Upper Marlboro, 20774 — Serving the DMV area
            </address>
          </div>
        </section>
      </main>

      {/* Minimal footer */}
      <footer className="border-t border-black/5">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <div aria-hidden className="flex h-6 w-6 items-center justify-center rounded bg-black text-white text-xs font-extrabold font-kmark">K</div>
            <span className="text-base font-logo font-extrabold tracking-tight">KLINUS</span>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-sm text-black/70">
            <a href={calendly} className="hover:text-black">Book</a>
            <a href={email} className="hover:text-black">Email</a>
            <a href={phone} className="hover:text-black">Call</a>
            <a href="#services" className="hover:text-black">Services</a>
            <a href="#reviews" className="hover:text-black">Reviews</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
