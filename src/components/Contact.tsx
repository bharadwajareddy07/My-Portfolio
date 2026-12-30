import React, { useState } from 'react';
import { ArrowUpRight, Copy, Check, Send } from 'lucide-react';

export const Contact: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState<'email' | 'phone' | null>(null);

  const email = 'v.s.bharadwajareddy@gmail.com';
  const phone = '+91 9121006439';

  const copy = (value: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(value);
    setCopied(type);
    setTimeout(() => setCopied(null), 1800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="section-spacing bg-[#FAF9F6]">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left editorial callout */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <span className="text-[11px] font-mono text-[#EA580C] tracking-wider uppercase">
                08 / Contact
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#18181B] mt-1.5 leading-tight">
                Let&apos;s build something useful<span className="text-[#EA580C]">.</span>
              </h2>
            </div>

            <p className="text-base text-[#57534E] max-w-md leading-relaxed">
              Open to Software Engineering, RAG, and Full-Stack Development internship opportunities. Reach out directly anytime.
            </p>

            <div className="divide-y divide-[#E7E5E4] border-t border-b border-[#E7E5E4] text-sm">
              <div className="py-3.5 flex items-center justify-between gap-2">
                <a href={`mailto:${email}`} className="text-[#18181B] hover:text-[#C2410C] truncate">
                  {email}
                </a>
                <button
                  type="button"
                  onClick={() => copy(email, 'email')}
                  className="text-[#78716C] hover:text-[#18181B] cursor-pointer"
                  aria-label="Copy email"
                >
                  {copied === 'email' ? <Check className="w-4 h-4 text-[#EA580C]" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <div className="py-3.5 flex items-center justify-between gap-2">
                <a href="tel:+919121006439" className="text-[#18181B] hover:text-[#C2410C]">
                  {phone}
                </a>
                <button
                  type="button"
                  onClick={() => copy(phone, 'phone')}
                  className="text-[#78716C] hover:text-[#18181B] cursor-pointer"
                  aria-label="Copy phone"
                >
                  {copied === 'phone' ? <Check className="w-4 h-4 text-[#EA580C]" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <a
                href="https://github.com/bharadwajareddy07"
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 flex items-center justify-between text-[#57534E] hover:text-[#18181B]"
              >
                <span>GitHub — bharadwajareddy07</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/sai-bharadwajareddy-vanukuri-34180038b/"
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 flex items-center justify-between text-[#57534E] hover:text-[#18181B]"
              >
                <span>LinkedIn — sai-bharadwajareddy-vanukuri</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right minimal form */}
          <div className="lg:col-span-6 bento-card p-5 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              {sent && (
                <div className="p-3 rounded-lg bg-[#EA580C]/10 border border-[#EA580C]/30 text-xs text-[#C2410C]">
                  Your email client has been opened with your message.
                </div>
              )}
              <div>
                <label htmlFor="name" className="block text-[11px] font-mono uppercase text-[#78716C] mb-1.5">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F6] border border-[#E7E5E4] text-sm text-[#18181B] placeholder-[#A8A29E] focus:outline-none focus:border-[#EA580C]"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-[11px] font-mono uppercase text-[#78716C] mb-1.5">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F6] border border-[#E7E5E4] text-sm text-[#18181B] placeholder-[#A8A29E] focus:outline-none focus:border-[#EA580C]"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-[11px] font-mono uppercase text-[#78716C] mb-1.5">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Hi Bharadwaja, I'd like to talk about..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F6] border border-[#E7E5E4] text-sm text-[#18181B] placeholder-[#A8A29E] focus:outline-none focus:border-[#EA580C] resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3 sm:py-2.5 rounded-full bg-[#18181B] hover:bg-[#292524] text-[#FAF9F6] text-sm font-semibold transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
