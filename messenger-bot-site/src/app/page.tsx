const highlights = [
  {
    title: "Instant Welcome",
    description:
      "Greets every visitor to the MD Siam Islam page with a bilingual message that sets expectations and offers helpful shortcuts.",
  },
  {
    title: "Smart Main Menu",
    description:
      "Messenger buttons for View Products, Talk to Admin, and FAQ streamline navigation and reduce manual follow-ups.",
  },
  {
    title: "Always On",
    description:
      "24/7 auto-responses in Bangla + English, with quick replies that answer common questions within seconds.",
  },
];

const faqs = [
  {
    question: "How quickly can it launch?",
    answer:
      "The bot goes live in under a week, including copywriting, menu design, and final QA inside Meta Business Suite.",
  },
  {
    question: "Can we connect our shop later?",
    answer:
      "Yes. The flow is engineered to plug into product catalogs, Shopify, or a custom site whenever you are ready.",
  },
  {
    question: "Is manual override supported?",
    answer:
      "Admins can jump into any conversation instantly, and the bot can hand off to a human when customers tap Talk to Admin.",
  },
];

const quickReplies = [
  {
    label: "Delivery Charge?",
    bn: "ডেলিভারি চার্জ কত?",
    en: "Our standard delivery fee is ৳80 inside Dhaka and ৳120 nationwide.",
  },
  {
    label: "Order Process",
    bn: "অর্ডার করতে কী করতে হবে?",
    en: "Tap ‘View Products’, pick your item, then share your phone and address to confirm.",
  },
  {
    label: "Support Hours",
    bn: "সাপোর্ট কখন পাবো?",
    en: "The bot answers 24/7, and a team member is available daily 10am–10pm.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-white text-slate-900">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
              Messenger Automation
            </p>
            <h1 className="text-3xl font-semibold sm:text-4xl">
              MD Siam Islam — Facebook Messenger Bot
            </h1>
          </div>
          <a
            href="#contact"
            className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-700"
          >
            Book The Build
          </a>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-20 px-6 py-16">
        <section className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div className="space-y-6">
            <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">
              Automate every customer conversation without losing the personal
              touch.
            </h2>
            <p className="text-lg text-slate-600">
              A bilingual (Bangla + English) Messenger bot that welcomes
              visitors, answers FAQs, routes hot leads to an admin, and keeps
              MD Siam Islam responsive 24/7. The experience is crafted to feel
              simple, human, and on-brand from the very first message.
            </p>
            <div className="flex flex-wrap gap-3 text-sm text-slate-500">
              <span className="rounded-full border border-slate-200 px-4 py-2">
                Welcome Scene
              </span>
              <span className="rounded-full border border-slate-200 px-4 py-2">
                Button Menu
              </span>
              <span className="rounded-full border border-slate-200 px-4 py-2">
                Quick Replies
              </span>
              <span className="rounded-full border border-slate-200 px-4 py-2">
                Human Handoff
              </span>
              <span className="rounded-full border border-slate-200 px-4 py-2">
                Analytics Dashboard
              </span>
            </div>
          </div>
          <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
              Sample Welcome Flow
            </p>
            <div className="space-y-4 text-sm leading-relaxed">
              <p className="rounded-2xl bg-slate-900 px-4 py-3 text-white">
                {`👋 স্বাগতম! Welcome to MD Siam Islam.`} <br />
                {`কী জানতে চান? How can I help today?`}
              </p>
              <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-4">
                <p className="font-semibold">Main Menu Buttons</p>
                <ul className="mt-3 space-y-2">
                  {["View Products", "Talk to Admin", "FAQ"].map((label) => (
                    <li
                      key={label}
                      className="rounded-full bg-white px-4 py-2 text-slate-600 shadow-sm"
                    >
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="rounded-2xl border border-slate-200 px-4 py-3 text-slate-600">
                {`Tap any option or ask in Bangla/English. I'm online ২৪/৭!`}
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-3">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="space-y-4 rounded-3xl border border-slate-200 bg-white p-8 shadow-lg shadow-slate-200/60"
            >
              <h3 className="text-xl font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600">{item.description}</p>
            </div>
          ))}
        </section>

        <section className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-start">
          <div className="space-y-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60">
            <h2 className="text-2xl font-semibold">Quick Reply Library</h2>
            <p className="text-sm text-slate-600">
              Ready-to-deploy responses that keep conversations flowing fast in
              both languages.
            </p>
            <div className="space-y-4">
              {quickReplies.map((reply) => (
                <div key={reply.label} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                    {reply.label}
                  </p>
                  <p className="mt-2 font-semibold text-slate-900">
                    {reply.bn}
                  </p>
                  <p className="text-sm text-slate-600">{reply.en}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-6 rounded-3xl border border-slate-200 bg-slate-900 p-8 text-slate-50 shadow-xl shadow-slate-200/60">
            <h2 className="text-2xl font-semibold">Delivery Timeline</h2>
            <ul className="space-y-4 text-sm">
              <li>
                <span className="font-semibold">Day 1:</span> Discovery call,
                content intake, access to Meta Business Suite.
              </li>
              <li>
                <span className="font-semibold">Day 2-3:</span> Flow blueprint,
                bilingual copywriting, menu + quick reply mapping.
              </li>
              <li>
                <span className="font-semibold">Day 4:</span> Bot build-out in
                Meta, human handoff logic, CTA links for future shop integration.
              </li>
              <li>
                <span className="font-semibold">Day 5:</span> QA, stakeholder
                review, go-live, and handover checklist.
              </li>
            </ul>
            <div className="rounded-2xl bg-slate-800 p-6 text-sm">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                Investment
              </p>
              <p className="mt-3 text-3xl font-semibold">
                ৳18,500 BDT
              </p>
              <p className="mt-2 text-slate-300">
                Includes strategy, build, testing, and 14 days of post-launch
                support. Optional monthly optimization retainer starts at ৳5,000.
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
              FAQ
            </p>
            <h2 className="text-2xl font-semibold text-slate-900">
              Everything needed for launch — taken care of.
            </h2>
            <p className="text-sm text-slate-600">
              From crafting the voice to linking future product catalogs, the
              bot keeps MD Siam Islam responsive and ready for growth.
            </p>
          </div>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question} className="space-y-3 rounded-2xl border border-slate-200 p-6">
                <h3 className="text-base font-semibold text-slate-900">
                  {faq.question}
                </h3>
                <p className="text-sm text-slate-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer
        id="contact"
        className="border-t border-slate-200 bg-slate-900 text-slate-50"
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-16 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold">Ready to activate it?</h2>
            <p className="text-sm text-slate-300">
              Share admin access to the MD Siam Islam Facebook page and the bot
              goes live in five days. After launch you will receive a concise
              playbook to monitor conversations, update quick replies, and add
              website or shop links anytime.
            </p>
          </div>
          <div className="space-y-2 text-sm">
            <p className="text-slate-400">Next steps</p>
            <ul className="space-y-1 text-slate-200">
              <li>👉 Send preferred contact (email/WhatsApp)</li>
              <li>👉 Provide page admin role</li>
              <li>👉 Confirm payment milestone</li>
            </ul>
            <a
              href="mailto:hello@mdsiamislam.com"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-semibold text-slate-900 shadow-sm transition hover:bg-slate-100"
            >
              hello@mdsiamislam.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
