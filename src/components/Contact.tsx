import { useState, type FormEvent } from 'react';
import { CheckCircle2, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { Reveal, SectionHeading } from './Reveal';

type Status = 'idle' | 'sending' | 'sent';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status !== 'idle') return;
    setStatus('sending');
    const form = e.currentTarget;
    window.setTimeout(() => {
      setStatus('sent');
      form.reset();
    }, 900);
  };

  return (
    <section id="contact" className="bg-cream-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <Reveal>
              <SectionHeading
                eyebrow="Contact"
                title="Write to the apothecary"
              />
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-8 max-w-md text-lg leading-relaxed text-moss-950/70">
                Questions about a remedy, an order, or wholesale? We read every
                message and usually reply within a working day.
              </p>
            </Reveal>
            <div className="mt-10 space-y-6">
              {[
                {
                  icon: MapPin,
                  title: 'Visit us',
                  body: 'Mayuri Herbals, Plantation Road, Wayanad, Kerala 673121',
                },
                {
                  icon: Phone,
                  title: 'Call us',
                  body: '+91 49362 00000 · Mon–Sat, 9am–6pm IST',
                },
                {
                  icon: Mail,
                  title: 'Email us',
                  body: 'hello@mayuriherbals.in',
                },
              ].map(({ icon: Icon, title, body }, i) => (
                <Reveal key={title} delay={200 + i * 100}>
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-moss-100 text-moss-700">
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </span>
                    <div>
                      <h3 className="font-display text-lg text-moss-900">{title}</h3>
                      <p className="mt-0.5 text-[15px] leading-relaxed text-moss-950/65">
                        {body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={200}>
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-white p-8 shadow-sm sm:p-10"
            >
              {status === 'sent' ? (
                <div className="flex h-full min-h-[22rem] flex-col items-center justify-center text-center">
                  <CheckCircle2 className="h-12 w-12 text-moss-600" strokeWidth={1.5} />
                  <h3 className="mt-5 font-display text-2xl text-moss-900">
                    Message received
                  </h3>
                  <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-moss-950/60">
                    Thank you for writing to us. We will reply to your message
                    within one working day.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="mt-6 text-sm font-medium text-clay-600 underline-offset-4 hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-xs uppercase tracking-wider text-moss-950/60">
                        Name
                      </span>
                      <input
                        type="text"
                        required
                        placeholder="Your name"
                        className="mt-2 w-full rounded-lg border border-moss-900/15 bg-cream-50 px-4 py-3 text-[15px] text-moss-950 outline-none transition-colors placeholder:text-moss-950/35 focus:border-clay-500 focus:ring-2 focus:ring-clay-500/20"
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs uppercase tracking-wider text-moss-950/60">
                        Email
                      </span>
                      <input
                        type="email"
                        required
                        placeholder="you@example.com"
                        className="mt-2 w-full rounded-lg border border-moss-900/15 bg-cream-50 px-4 py-3 text-[15px] text-moss-950 outline-none transition-colors placeholder:text-moss-950/35 focus:border-clay-500 focus:ring-2 focus:ring-clay-500/20"
                      />
                    </label>
                  </div>
                  <label className="block">
                    <span className="text-xs uppercase tracking-wider text-moss-950/60">
                      Subject
                    </span>
                    <select
                      className="mt-2 w-full rounded-lg border border-moss-900/15 bg-cream-50 px-4 py-3 text-[15px] text-moss-950 outline-none transition-colors focus:border-clay-500 focus:ring-2 focus:ring-clay-500/20"
                      defaultValue="Order enquiry"
                    >
                      <option>Order enquiry</option>
                      <option>Product guidance</option>
                      <option>Wholesale &amp; stockists</option>
                      <option>Something else</option>
                    </select>
                  </label>
                  <label className="block">
                    <span className="text-xs uppercase tracking-wider text-moss-950/60">
                      Message
                    </span>
                    <textarea
                      required
                      rows={5}
                      placeholder="How can we help?"
                      className="mt-2 w-full resize-none rounded-lg border border-moss-900/15 bg-cream-50 px-4 py-3 text-[15px] text-moss-950 outline-none transition-colors placeholder:text-moss-950/35 focus:border-clay-500 focus:ring-2 focus:ring-clay-500/20"
                    />
                  </label>
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-moss-800 px-7 py-3.5 text-sm font-medium tracking-wide text-cream-50 transition-all duration-300 hover:bg-moss-700 disabled:opacity-70 sm:w-auto"
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Send message
                      </>
                    )}
                  </button>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
