import React, { useState } from 'react';
import { Share2, Link, Printer, Download, Copy, Check, MessageSquare } from 'lucide-react';

const FacebookIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const TwitterIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

export default function ShareBar() {
  const [copied, setCopied] = useState(false);

  const shareUrl = window.location.href;
  const shareTitle = "Hindu Panchang and Regional Calendar Almanac";

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const shareLinks = [
    {
      label: 'WhatsApp',
      url: `https://api.whatsapp.com/send?text=${encodeURIComponent(shareTitle + ' - ' + shareUrl)}`,
      color: 'bg-emerald-600 hover:bg-emerald-700 text-white',
      icon: MessageSquare
    },
    {
      label: 'Facebook',
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
      color: 'bg-blue-600 hover:bg-blue-700 text-white',
      icon: FacebookIcon
    },
    {
      label: 'X (Twitter)',
      url: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareTitle)}`,
      color: 'bg-neutral-800 hover:bg-neutral-900 text-white',
      icon: TwitterIcon
    }
  ];

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 bg-bg-secondary border border-border-color/60 rounded-2xl p-3.5 print:hidden font-sans">
      <div className="flex items-center space-x-2 text-xs font-bold text-text-secondary uppercase tracking-wider">
        <Share2 className="w-4 h-4 text-saffron-900" />
        <span>Share Almanac</span>
      </div>

      <div className="flex flex-wrap gap-2 items-center">
        {/* Social Share Buttons */}
        {shareLinks.map((link, idx) => {
          const Icon = link.icon;
          return (
            <a
              key={idx}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all hover:scale-102 ${link.color}`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span className="hidden md:inline">{link.label}</span>
            </a>
          );
        })}

        {/* Copy Link Button */}
        <button
          onClick={handleCopy}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-border-color bg-card-bg text-text-primary hover:bg-bg-secondary transition-all hover:scale-102"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600 animate-in zoom-in" />
              <span className="text-emerald-600">Copied!</span>
            </>
          ) : (
            <>
              <Link className="w-3.5 h-3.5 text-saffron-900" />
              <span>Copy Link</span>
            </>
          )}
        </button>

        {/* Print Button */}
        <button
          onClick={handlePrint}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-border-color bg-card-bg text-text-primary hover:bg-bg-secondary transition-all hover:scale-102"
        >
          <Printer className="w-3.5 h-3.5 text-saffron-900" />
          <span>Print</span>
        </button>

        {/* PDF Download Button */}
        <button
          onClick={handlePrint}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-saffron-900 text-gold hover:bg-saffron-850 transition-all hover:scale-102 shadow-xs"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Save PDF</span>
        </button>
      </div>
    </div>
  );
}
