import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { FiCheck, FiMail, FiSend } from 'react-icons/fi';
import Reveal from '../ui/Reveal';
import Eyebrow from '../ui/Eyebrow';
import GlassCard from '../ui/GlassCard';
import MagneticButton from '../ui/MagneticButton';
import { profile } from '../../constants/data';

// Set these once an EmailJS account is connected (emailjs.com).
// Until then, submission fails gracefully with an inline error.
const SERVICE_ID = 'YOUR_EMAILJS_SERVICE_ID';
const TEMPLATE_ID = 'YOUR_EMAILJS_TEMPLATE_ID';
const PUBLIC_KEY = 'YOUR_EMAILJS_PUBLIC_KEY';

const fields = [
  { name: 'name', label: 'Your name', type: 'text' },
  { name: 'email', label: 'Your email', type: 'email' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [focused, setFocused] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      if (SERVICE_ID.startsWith('YOUR_')) throw new Error('EmailJS not configured');
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, form, PUBLIC_KEY);
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <section id="contact" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-4xl px-6">
        <Reveal>
          <Eyebrow index="06">contact</Eyebrow>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="max-w-xl font-display text-4xl leading-tight tracking-tight text-text sm:text-5xl">
            Let&apos;s build something worth shipping.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-lg text-text-dim">
            Have a project in mind, or just want to talk shop? My inbox is open.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <GlassCard className="mt-12 p-6 sm:p-10">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                {fields.map((field) => (
                  <div key={field.name} className="relative">
                    <input
                      id={field.name}
                      name={field.name}
                      type={field.type}
                      required
                      value={form[field.name]}
                      onChange={handleChange}
                      onFocus={() => setFocused(field.name)}
                      onBlur={() => setFocused('')}
                      className="peer w-full border-b border-border bg-transparent pb-2.5 pt-6 text-text outline-none transition-colors focus:border-indigo-400"
                    />
                    <label
                      htmlFor={field.name}
                      className={`pointer-events-none absolute left-0 font-mono text-xs uppercase tracking-wide transition-all duration-200 ${
                        form[field.name] || focused === field.name
                          ? 'top-0 text-indigo-400'
                          : 'top-6 text-sm text-text-faint normal-case tracking-normal'
                      }`}
                    >
                      {field.label}
                    </label>
                  </div>
                ))}
              </div>

              <div className="relative">
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={handleChange}
                  onFocus={() => setFocused('message')}
                  onBlur={() => setFocused('')}
                  className="peer w-full resize-none border-b border-border bg-transparent pb-2.5 pt-6 text-text outline-none transition-colors focus:border-indigo-400"
                />
                <label
                  htmlFor="message"
                  className={`pointer-events-none absolute left-0 font-mono text-xs uppercase tracking-wide transition-all duration-200 ${
                    form.message || focused === 'message'
                      ? 'top-0 text-indigo-400'
                      : 'top-6 text-sm text-text-faint normal-case tracking-normal'
                  }`}
                >
                  Your message
                </label>
              </div>

              <div className="flex items-center gap-5">
                <MagneticButton type="submit" variant="primary" disabled={status === 'sending'}>
                  <AnimatePresence mode="wait" initial={false}>
                    {status === 'success' ? (
                      <motion.span
                        key="sent"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="inline-flex items-center gap-2"
                      >
                        <FiCheck /> Sent
                      </motion.span>
                    ) : (
                      <motion.span
                        key="send"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="inline-flex items-center gap-2"
                      >
                        <FiSend /> {status === 'sending' ? 'Sending…' : 'Send message'}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </MagneticButton>

                <a
                  href={`mailto:${profile.email}`}
                  data-cursor="hover"
                  className="inline-flex items-center gap-2 text-sm text-text-dim transition-colors hover:text-text"
                >
                  <FiMail size={15} /> {profile.email}
                </a>
              </div>

              {status === 'error' && (
                <p className="font-mono text-xs text-red-400">
                  Message couldn&apos;t be sent — email me directly instead.
                </p>
              )}
            </form>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}
