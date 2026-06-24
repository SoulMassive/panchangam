import React, { useState } from 'react';
import { Share2, Printer, Download, Link2, Check, MessageSquare } from 'lucide-react';

export default function PanchangShareBar({ title = "Daily Panchang", date = new Date() }) {
  const [copied, setCopied] = useState(false);
  const shareUrl = window.location.href;
  const shareText = `Check out the Hindu Panchang Almanac for ${date.toLocaleDateString()} - ${title}: ${shareUrl}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    window.print(); // Direct standard trigger for PDF creation
  };

  const encodedText = encodeURIComponent(shareText);
  const encodedUrl = encodeURIComponent(shareUrl);

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl border border-border-color bg-card-bg/60 backdrop-blur-xs shadow-xs font-sans print:hidden">
      <div className="flex items-center space-x-2 text-text-secondary">
        <Share2 className="w-4 h-4 text-saffron-900" />
        <span className="text-xs font-bold uppercase tracking-wider">Share Almanac</span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {/* WhatsApp */}
        <a
          href={`https://api.whatsapp.com/send?text=${encodedText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors"
          title="Share on WhatsApp"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>

        {/* Facebook */}
        <a
          href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors"
          title="Share on Facebook"
        >
          <span className="font-bold">f</span>
          <span className="hidden sm:inline ml-1">Facebook</span>
        </a>

        {/* Twitter / X */}
        <a
          href={`https://twitter.com/intent/tweet?text=${encodedText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-850 text-white text-xs font-semibold transition-colors"
          title="Share on X"
        >
          <span className="font-bold">X</span>
          <span className="hidden sm:inline ml-1">Tweet</span>
        </a>

        {/* Copy Link */}
        <button
          onClick={handleCopyLink}
          className="flex items-center space-x-1 px-3 py-1.5 rounded-lg border border-border-color bg-bg-secondary hover:bg-saffron-900/10 hover:text-saffron-900 text-text-primary text-xs font-semibold transition-colors"
          title="Copy Link to Clipboard"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Link2 className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied!' : 'Copy Link'}</span>
        </button>

        {/* Print */}
        <button
          onClick={handlePrint}
          className="flex items-center space-x-1 px-3 py-1.5 rounded-lg border border-border-color bg-bg-secondary hover:bg-saffron-900/10 hover:text-saffron-900 text-text-primary text-xs font-semibold transition-colors"
          title="Print"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>Print</span>
        </button>

        {/* Download PDF */}
        <button
          onClick={handleDownloadPDF}
          className="flex items-center space-x-1 px-3 py-1.5 rounded-lg border border-border-color bg-bg-secondary hover:bg-saffron-900/10 hover:text-saffron-900 text-text-primary text-xs font-semibold transition-colors"
          title="Download PDF"
        >
          <Download className="w-3.5 h-3.5" />
          <span>PDF</span>
        </button>
      </div>
    </div>
  );
}
