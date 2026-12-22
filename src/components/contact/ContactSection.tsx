"use client";

import { useState } from "react";
import { ContactSectionContent, SocialIconKey } from "@/types/contact";

interface ContactSectionProps {
  data: ContactSectionContent;
}

export const CV_URL = process.env.NEXT_PUBLIC_CV_URL;

function SocialSvgIcon({ type }: { type: SocialIconKey }) {
  if (type === "linkedin") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M12 2A10 10 0 0 0 2 12C2 16.42 4.87 20.17 8.84 21.5C9.34 21.58 9.5 21.27 9.5 21C9.5 20.77 9.5 20.14 9.5 19.31C6.73 19.91 6.14 17.97 6.14 17.97C5.68 16.81 5.03 16.5 5.03 16.5C4.12 15.88 5.1 15.9 5.1 15.9C6.1 15.97 6.63 16.93 6.63 16.93C7.5 18.45 8.97 18 9.54 17.76C9.63 17.11 9.89 16.67 10.17 16.42C7.95 16.17 5.62 15.31 5.62 11.5C5.62 10.39 6 9.5 6.65 8.79C6.55 8.54 6.2 7.5 6.75 6.15C6.75 6.15 7.59 5.88 9.5 7.17C10.29 6.95 11.15 6.84 12 6.84C12.85 6.84 13.71 6.95 14.5 7.17C16.41 5.88 17.25 6.15 17.25 6.15C17.8 7.5 17.45 8.54 17.35 8.79C18 9.5 18.38 10.39 18.38 11.5C18.38 15.32 16.04 16.16 13.81 16.41C14.17 16.72 14.5 17.33 14.5 18.26C14.5 19.6 14.5 20.68 14.5 21C14.5 21.27 14.66 21.59 15.17 21.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

export function ContactSection({ data }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [composerOpen, setComposerOpen] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [senderSubject, setSenderSubject] = useState("");
  const [senderMessage, setSenderMessage] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(data.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSendMailto = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      senderSubject.trim() || "Hello Lu'lu' — Portfolio Inquiry"
    );
    const body = encodeURIComponent(
      `${senderMessage.trim()}\n\n— ${senderName.trim() || "Visitor"}`
    );
    window.location.href = `mailto:${data.email}?subject=${subject}&body=${body}`;
    setComposerOpen(false);
  };

  return (
    <section
      id={data.sectionId}
      className="relative w-full pt-16 pb-28 text-[#1E1B38] sm:pt-24 md:pb-12"
    >
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-8 md:pl-28 md:pr-12">
        {/* Main Contact Card — Gradasi Pink Phoning & Putih */}
        <div className="relative overflow-hidden rounded-[28px] border-[3px] border-[#1E1B38] bg-gradient-to-br from-white via-[#FDECEF] to-[#F9D0CE] p-5 shadow-[6px_8px_0px_#1E1B38] sm:rounded-[34px] sm:p-10 lg:p-14 lg:shadow-[8px_10px_0px_#1E1B38]">
          {/* Aksen Soft Pink Blob di Pojok Kanan Atas */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-14 -top-14 h-52 w-52 rounded-full bg-[#FF5DFF]/20"
          />

          {/* Top Bar: Badge + Tombol SEND MESSAGE */}
          <div className="relative z-10 flex flex-wrap items-start justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#1E1B38] bg-[#F8D7D1] px-4 py-1 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#1E1B38] shadow-[3px_4px_0px_#1E1B38]">
                <span>✉</span>
                <span>{data.badgeLabel}</span>
              </div>

              <h2 className="mt-6 text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] text-[#1E1B38] sm:text-6xl lg:text-[64px]">
                {data.headlinePrimary}{" "}
                <span className="block font-serif font-bold italic tracking-normal">
                  {data.headlineItalic}
                </span>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setComposerOpen((prev) => !prev)}
              className="group inline-flex items-center gap-3.5 rounded-full border-2 border-[#1E1B38] bg-white py-2 pl-5 pr-2 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#1E1B38] shadow-[4px_5px_0px_#1E1B38] transition-all hover:-translate-y-0.5 hover:bg-[#F9D0CE] active:translate-y-0"
            >
              <span>{data.ctaButtonLabel}</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border-[1.5px] border-[#1E1B38] bg-[#1E1B38] text-white transition-transform group-hover:rotate-12">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z"
                  />
                </svg>
              </span>
            </button>
          </div>

          {/* Inline Message Composer */}
          {composerOpen && (
            <form
              onSubmit={handleSendMailto}
              className="relative z-10 mt-8 rounded-[26px] border-2 border-[#1E1B38] bg-white/95 p-6 shadow-[5px_6px_0px_#1E1B38]"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#1E1B38] bg-[#F9D0CE] px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#1E1B38]">
                  DIRECT INQUIRY
                </span>
                <button
                  type="button"
                  onClick={() => setComposerOpen(false)}
                  aria-label="Close message composer"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-[#1E1B38] bg-white font-mono text-xs font-bold hover:bg-[#F9D0CE]"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Your name"
                  className="rounded-2xl border-2 border-[#1E1B38] bg-[#FFF9FA] px-4 py-2.5 text-sm font-medium text-[#1E1B38] outline-none focus:bg-[#FDECEF]"
                />
                <input
                  type="text"
                  value={senderSubject}
                  onChange={(e) => setSenderSubject(e.target.value)}
                  placeholder="Subject (e.g., Software Engineering Role / Collaboration)"
                  className="rounded-2xl border-2 border-[#1E1B38] bg-[#FFF9FA] px-4 py-2.5 text-sm font-medium text-[#1E1B38] outline-none focus:bg-[#FDECEF]"
                />
              </div>

              <textarea
                rows={3}
                required
                value={senderMessage}
                onChange={(e) => setSenderMessage(e.target.value)}
                placeholder="Write your message..."
                className="mt-3.5 w-full rounded-2xl border-2 border-[#1E1B38] bg-[#FFF9FA] px-4 py-3 text-sm font-medium text-[#1E1B38] outline-none focus:bg-[#FDECEF]"
              />

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[11px] text-[#1E1B38]/65">
                  Opens your mail client addressed to {data.email}
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-[#1E1B38] bg-[#F9D0CE] px-5 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#1E1B38] shadow-[3px_4px_0px_#1E1B38] transition-transform hover:-translate-y-0.5"
                >
                  <span>OPEN IN MAIL</span>
                  <span>↗</span>
                </button>
              </div>
            </form>
          )}

          {/* Middle Section: Subheadline & Direct Email */}
          <div className="relative z-10 mt-12 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-5">
              <p className="max-w-md text-base leading-relaxed text-[#1E1B38]/85 sm:text-lg">
                {data.subheadline}
              </p>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#1E1B38]/60">
                {data.availabilityNote}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#1E1B38]/65">
                <span>✉</span>
                <span>{data.emailLabel}</span>
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-2.5 sm:gap-3">
                <a
                  href={`mailto:${data.email}`}
                  className="group inline-flex max-w-full items-center gap-1.5 whitespace-nowrap text-[17px] font-extrabold tracking-tight text-[#1E1B38] transition-colors hover:text-[#9D2A62] sm:text-3xl lg:text-[40px]"
                >
                  <span>{data.email}</span>
                  <span className="inline-block shrink-0 text-base transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 sm:text-2xl">
                    ↗
                  </span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="shrink-0 rounded-full border-[1.5px] border-[#1E1B38] bg-white px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#1E1B38] shadow-[2px_3px_0px_#1E1B38] transition-colors hover:bg-[#F9D0CE] sm:px-3.5 sm:text-[11px]"
                >
                  {copied ? "COPIED ✓" : "COPY"}
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Bar: Hanya Ikon LinkedIn & GitHub */}
          <div className="relative z-10 mt-10 flex flex-wrap items-center justify-between gap-4 border-t-2 border-[#1E1B38]/12 pt-7">
            <div className="flex items-center gap-3">
              {data.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#1E1B38] bg-white text-[#1E1B38] shadow-[3px_4px_0px_#1E1B38] transition-all hover:-translate-y-0.5 hover:bg-[#F9D0CE]"
                >
                  <SocialSvgIcon type={social.icon} />
                </a>
              ))}
            </div>

            <a
              href={CV_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#1E1B38] bg-white px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#1E1B38] shadow-[3px_4px_0px_#1E1B38] transition-all hover:-translate-y-0.5 hover:bg-[#F6FF02]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3v12m0 0 4-4m-4 4-4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"
                />
              </svg>
              <span>Download CV</span>
            </a>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-10 px-2 font-mono text-xs font-semibold text-[#1E1B38]/75">
          <p>{data.footerText}</p>
        </footer>
      </div>
    </section>
  );
}