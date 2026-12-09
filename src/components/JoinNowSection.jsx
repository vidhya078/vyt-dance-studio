import { useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, Send } from 'lucide-react';
import { STUDIO_INFO } from '../config/studioConfig';
import { WESTERN_STYLES } from '../data/programsData';
import { useReveal } from '../hooks/useReveal';

const CATEGORIES = ['Western Dance', 'Bharatanatyam', 'Zumba', 'Folk Dance'];
const MODES = ['Offline (Nagercoil Studio)', 'Online Classes', 'Flexible (Online / Offline)'];

export default function JoinNowSection({ selection, onSelectionChange }) {
  const [ref, isVisible] = useReveal();

  const [formData, setFormData] = useState({
    studentName: '',
    age: '',
    phone: '',
    mode: MODES[0],
    message: '',
    deskNumber: STUDIO_INFO.phones[0].whatsappNumber,
  });

  const [preparedEnquiry, setPreparedEnquiry] = useState(null);
  const [copied, setCopied] = useState(false);

  const selectedCategory = selection?.category || 'Western Dance';
  const selectedStyle =
    selectedCategory === 'Western Dance'
      ? selection?.style || WESTERN_STYLES[0].name
      : '';

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    if (name === 'category') {
      onSelectionChange({
        category: value,
        style: value === 'Western Dance' ? selection?.style || WESTERN_STYLES[0].name : '',
      });
      setPreparedEnquiry(null);
      return;
    }
    if (name === 'style') {
      onSelectionChange({
        category: selectedCategory,
        style: value,
      });
      setPreparedEnquiry(null);
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const buildWhatsappMessage = () => {
    const lines = [
      'Hello VYT Dance Studio, I would like to submit an enquiry:',
      '',
      `Student Name: ${formData.studentName.trim()}`,
      `Age: ${formData.age.trim()}`,
      `Phone Number: ${formData.phone.trim()}`,
      `Interested Dance Category: ${selectedCategory}`,
    ];

    if (selectedCategory === 'Western Dance' && selectedStyle) {
      lines.push(`Preferred Dance Style: ${selectedStyle}`);
    }

    lines.push(`Class Mode Preference: ${formData.mode}`);

    if (formData.message.trim()) {
      lines.push(`Message: ${formData.message.trim()}`);
    }

    return lines.join('\n');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const messageText = buildWhatsappMessage();
    const whatsappUrl = `https://wa.me/${formData.deskNumber}?text=${encodeURIComponent(
      messageText
    )}`;
    const selectedDesk =
      STUDIO_INFO.phones.find((p) => p.whatsappNumber === formData.deskNumber) ||
      STUDIO_INFO.phones[0];

    setPreparedEnquiry({
      messageText,
      whatsappUrl,
      deskDisplay: selectedDesk.display,
    });
    setCopied(false);

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopy = async () => {
    if (!preparedEnquiry) return;
    try {
      await navigator.clipboard.writeText(preparedEnquiry.messageText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="join-now"
      className="border-t border-white/10 bg-[#050505] py-24 sm:py-28"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 reveal-base ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.26em] text-[#E50914]">
            Join Now
          </span>
          <h2 className="font-display mt-3 text-4xl tracking-wide text-white sm:text-5xl">
            CLASS ENQUIRY
          </h2>
          <p className="mt-3 text-sm text-zinc-400 sm:text-base">
            Complete the details below to send your enquiry directly to VYT Dance Studio on
            WhatsApp.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-10 rounded-3xl border border-white/15 bg-black p-6 sm:p-9"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="studentName"
                className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-zinc-300"
              >
                Student Name *
              </label>
              <input
                id="studentName"
                name="studentName"
                type="text"
                required
                value={formData.studentName}
                onChange={handleFieldChange}
                placeholder="Enter full name"
                className="w-full rounded-xl border border-white/15 bg-[#080808] px-4 py-3 text-sm text-white placeholder-zinc-600 transition focus:border-[#E50914] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="age"
                className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-zinc-300"
              >
                Age *
              </label>
              <input
                id="age"
                name="age"
                type="number"
                min="4"
                max="85"
                required
                value={formData.age}
                onChange={handleFieldChange}
                placeholder="e.g. 18"
                className="w-full rounded-xl border border-white/15 bg-[#080808] px-4 py-3 text-sm text-white placeholder-zinc-600 transition focus:border-[#E50914] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="phone"
                className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-zinc-300"
              >
                Phone Number *
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={handleFieldChange}
                placeholder="+91 98765 43210"
                className="w-full rounded-xl border border-white/15 bg-[#080808] px-4 py-3 text-sm text-white placeholder-zinc-600 transition focus:border-[#E50914] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="mode"
                className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-zinc-300"
              >
                Online / Offline Preference *
              </label>
              <select
                id="mode"
                name="mode"
                value={formData.mode}
                onChange={handleFieldChange}
                className="w-full rounded-xl border border-white/15 bg-[#080808] px-4 py-3 text-sm text-white transition focus:border-[#E50914] focus:outline-none"
              >
                {MODES.map((mode) => (
                  <option key={mode} value={mode} className="bg-black text-white">
                    {mode}
                  </option>
                ))}
              </select>
            </div>

            <div className={selectedCategory === 'Western Dance' ? '' : 'sm:col-span-2'}>
              <label
                htmlFor="category"
                className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-zinc-300"
              >
                Interested Dance Category *
              </label>
              <select
                id="category"
                name="category"
                value={selectedCategory}
                onChange={handleFieldChange}
                className="w-full rounded-xl border border-white/15 bg-[#080808] px-4 py-3 text-sm text-white transition focus:border-[#E50914] focus:outline-none"
              >
                {CATEGORIES.map((category) => (
                  <option key={category} value={category} className="bg-black text-white">
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {selectedCategory === 'Western Dance' && (
              <div>
                <label
                  htmlFor="style"
                  className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-[#E50914]"
                >
                  Preferred Dance Style *
                </label>
                <select
                  id="style"
                  name="style"
                  value={selectedStyle}
                  onChange={handleFieldChange}
                  required
                  className="w-full rounded-xl border border-[#E50914]/60 bg-[#080808] px-4 py-3 text-sm text-white transition focus:border-[#E50914] focus:outline-none"
                >
                  {WESTERN_STYLES.map((style) => (
                    <option key={style.id} value={style.name} className="bg-black text-white">
                      {style.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="sm:col-span-2">
              <label
                htmlFor="deskNumber"
                className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-zinc-300"
              >
                Send WhatsApp Enquiry To
              </label>
              <select
                id="deskNumber"
                name="deskNumber"
                value={formData.deskNumber}
                onChange={handleFieldChange}
                className="w-full rounded-xl border border-white/15 bg-[#080808] px-4 py-3 text-sm text-white transition focus:border-[#E50914] focus:outline-none"
              >
                {STUDIO_INFO.phones.map((phone) => (
                  <option
                    key={phone.whatsappNumber}
                    value={phone.whatsappNumber}
                    className="bg-black text-white"
                  >
                    {phone.display} ({phone.label})
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="message"
                className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-zinc-300"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="3"
                value={formData.message}
                onChange={handleFieldChange}
                placeholder="Any preferred schedule or questions..."
                className="w-full rounded-xl border border-white/15 bg-[#080808] px-4 py-3 text-sm text-white placeholder-zinc-600 transition focus:border-[#E50914] focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-7 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#E50914] px-8 py-4 text-xs font-extrabold uppercase tracking-[0.2em] text-white red-glow transition hover:bg-[#ff1622]"
          >
            <MessageCircle className="h-4 w-4" />
            Send Enquiry via WhatsApp
            <Send className="h-4 w-4" />
          </button>

          {preparedEnquiry && (
            <div className="mt-7 rounded-2xl border border-[#E50914]/40 bg-[#080808] p-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E50914]">
                WhatsApp Message Prepared for {preparedEnquiry.deskDisplay}
              </p>
              <pre className="mt-3 whitespace-pre-wrap rounded-xl border border-white/10 bg-black p-4 font-sans text-xs leading-relaxed text-zinc-200">
                {preparedEnquiry.messageText}
              </pre>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={preparedEnquiry.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E50914] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-white"
                >
                  Open WhatsApp
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-white"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-[#E50914]" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? 'Copied' : 'Copy Message'}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
