import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { STAR_POINTS } from '@/components/comic/star';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/hooks/use-toast';
import { Bubble, Caption, Chapter, Panel } from '@/components/comic/Comic';
import { site } from '@/data/site';

const emptyForm = { name: '', email: '', message: '' };

const Contact = () => {
  const [formData, setFormData] = useState(emptyForm);
  const [sending, setSending] = useState(false);
  const [flash, setFlash] = useState(false);
  const [boom, setBoom] = useState(0);

  const sayHello = () => {
    setBoom((b) => b + 1);
    setFlash(true);
    setTimeout(() => {
      document.getElementById('name')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      document.getElementById('name')?.focus({ preventScroll: true });
    }, 450);
    setTimeout(() => setFlash(false), 1000);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      toast({ title: 'Email copied', description: site.email });
    } catch {
      toast({ title: 'Copy failed', description: `You can write to ${site.email}` });
    }
  };

  const openMailApp = () => {
    const subject = encodeURIComponent(`New message from ${formData.name || 'someone'}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    toast({ title: 'Email draft opened', description: 'If nothing opened, copy my address and write to me directly.' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

    if (!endpoint) {
      openMailApp();
      setFormData(emptyForm);
      return;
    }

    setSending(true);
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error('Failed to send');
      toast({ title: 'Message sent', description: "Thanks for reaching out. I'll reply soon." });
      setFormData(emptyForm);
    } catch {
      toast({ title: 'Sending via your email app', description: 'Direct send failed, so a draft is opening instead.' });
      openMailApp();
      setFormData(emptyForm);
    } finally {
      setSending(false);
    }
  };

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const field =
    'rounded-none border-0 border-b-[3px] border-background bg-transparent px-0 py-3 text-base text-background placeholder:text-background/50 focus-visible:border-primary focus-visible:ring-0 focus-visible:ring-offset-0';
  const lab = 'font-display text-xs font-semibold uppercase tracking-[0.14em] text-background/70';

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <Chapter
          chapter="Final chapter"
          label="Say hello"
          lines={['Have something', <span key="i">interesting <em>in mind?</em></span>]}
          size="text-[clamp(2.75rem,8.5vw,7rem)]"
          className="mb-14 sm:mb-20"
        />

        <div className="grid gap-3 lg:grid-cols-12">
          {/* Say-hello button */}
          <Panel tone="yellow" className="grid place-items-center gap-6 p-8 sm:p-10 lg:col-span-5 lg:row-span-2" rotate={-0.5}>
            <motion.button
              onClick={sayHello}
              aria-label="Say hello: jump to the contact form"
              className="group relative grid h-52 w-52 place-items-center sm:h-60 sm:w-60"
              whileHover={{ scale: 1.1, rotate: 8 }}
              whileTap={{ scale: 0.88, rotate: -6 }}
              transition={{ type: 'spring', stiffness: 400, damping: 14 }}
            >
              <motion.svg
                viewBox="0 0 100 100"
                aria-hidden
                className="absolute inset-0 h-full w-full drop-shadow-[6px_6px_0_#090909]"
                animate={{ rotate: 360 }}
                transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
              >
                <polygon points={STAR_POINTS} fill="#090909" stroke="#090909" strokeWidth="2" strokeLinejoin="round" />
              </motion.svg>
              <span className="relative font-comic text-4xl uppercase leading-[0.95] tracking-wide text-primary sm:text-5xl">
                Say<br />hello!
              </span>
            </motion.button>
            <p className="text-center font-comic text-3xl uppercase leading-none tracking-wide sm:text-4xl">Press the star</p>
            <Bubble right className="!bg-background !text-paper text-sm">
              I answer every one.
            </Bubble>
          </Panel>

          {/* Direct lines */}
          <Panel delay={0.08} className="p-6 sm:p-8 lg:col-span-7">
            <Caption className="mb-4">Direct line</Caption>
            <a
              href={`mailto:${site.email}`}
              className="group mt-3 block break-all font-comic text-[clamp(1.6rem,3.6vw,3rem)] uppercase leading-tight tracking-wide text-primary"
            >
              {site.email}
              <ArrowUpRight className="ml-2 inline h-[0.7em] w-[0.7em] transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
            <button onClick={copyEmail} className="u-link mt-4 inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[0.12em] text-mute hover:text-paper">
              <Copy size={14} /> Copy email
            </button>
            <ul className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                { icon: Linkedin, label: 'LinkedIn', href: site.linkedin },
                { icon: Github, label: 'GitHub', href: site.github },
                { icon: Mail, label: 'Email', href: `mailto:${site.email}` },
              ].map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="flex items-center justify-between border-[3px] border-paper px-3 py-2.5 font-display text-sm font-semibold uppercase tracking-[0.1em] transition-colors hover:bg-primary hover:text-background"
                  >
                    <span className="flex items-center gap-2">
                      <s.icon size={16} /> {s.label}
                    </span>
                    <ArrowUpRight size={14} />
                  </a>
                </li>
              ))}
            </ul>
            <p className="label mt-5">Based in {site.location}</p>
          </Panel>

          {/* The form, drawn as a speech bubble on a bone panel */}
          <Panel tone="bone" delay={0.14} rotate={0.4} className="p-6 sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-6" aria-label="Contact form">
              <div>
                <label htmlFor="name" className={lab}>Name</label>
                <Input id="name" name="name" required autoComplete="name" value={formData.name} onChange={onChange} placeholder="Your name" className={field} />
              </div>
              <div>
                <label htmlFor="email" className={lab}>Email</label>
                <Input id="email" name="email" type="email" required autoComplete="email" value={formData.email} onChange={onChange} placeholder="you@example.com" className={field} />
              </div>
              <div>
                <label htmlFor="message" className={lab}>Message</label>
                <Textarea id="message" name="message" required rows={4} value={formData.message} onChange={onChange} placeholder="Tell me about the project or role" className={`${field} resize-none`} />
              </div>
              <button type="submit" disabled={sending} className="btn-solid !border-background !shadow-[6px_6px_0_#090909] disabled:opacity-60">
                {sending ? 'Sending…' : 'Send it!'} <ArrowUpRight size={20} />
              </button>
            </form>
          </Panel>
        </div>

        <p className="mt-10 text-right font-comic text-3xl uppercase tracking-wide text-primary sm:text-4xl">To be continued…</p>
      </div>

      <AnimatePresence>
        {flash && (
          <motion.div
            key={boom}
            aria-hidden
            className="pointer-events-none fixed inset-0 z-[110] grid place-items-center overflow-hidden bg-background/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <motion.svg
              viewBox="0 0 100 100"
              className="h-[min(90vw,90vh)] w-[min(90vw,90vh)] drop-shadow-[10px_10px_0_#000]"
              initial={{ scale: 0, rotate: -50 }}
              animate={{ scale: [0, 1.15, 1], rotate: 0 }}
              exit={{ scale: 2.2, opacity: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <polygon points={STAR_POINTS} fill="hsl(46 93% 52%)" stroke="#090909" strokeWidth="2" strokeLinejoin="round" />
              <text x="50" y="57" textAnchor="middle" fontFamily="Bangers, Impact, sans-serif" fontSize="19" fill="#090909">KA-POW!</text>
            </motion.svg>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Contact;
