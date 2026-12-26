"use client";

import { Check, Copy, MessageCircle, ShieldAlert, X } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useScrollEngine } from "@/components/providers/LenisProvider";
import { GYM_CONFIG, buildWhatsAppUrl } from "@/lib/gymConfig";

export interface WhatsAppEnquiryPayload {
  title?: string;
  message: string;
}

interface WhatsAppContextValue {
  openWhatsApp: (payload?: Partial<WhatsAppEnquiryPayload>) => void;
}

const WhatsAppContext = createContext<WhatsAppContextValue | null>(null);

export function useWhatsApp(): WhatsAppContextValue {
  const ctx = useContext(WhatsAppContext);
  if (!ctx) throw new Error("useWhatsApp must be used inside <WhatsAppProvider>");
  return ctx;
}

export function WhatsAppProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { setScrollLocked } = useScrollEngine();
  const [preview, setPreview] = useState<WhatsAppEnquiryPayload | null>(null);
  const [copied, setCopied] = useState(false);

  const openWhatsApp = useCallback(
    (payload?: Partial<WhatsAppEnquiryPayload>) => {
      const message = payload?.message?.trim() || GYM_CONFIG.contact.defaultWhatsAppMessage;
      const title = payload?.title || "WhatsApp Membership Enquiry";

      if (!GYM_CONFIG.contact.isDemo) {
        const url = buildWhatsAppUrl(message);
        window.open(url, "_blank", "noopener,noreferrer");
        return;
      }

      // Demo safety: never dispatch enquiries to the demo number (+92 300 0000000).
      setCopied(false);
      setPreview({ title, message });
      const dialog = dialogRef.current;
      if (dialog && !dialog.open) {
        dialog.showModal();
        setScrollLocked(true);
      }
    },
    [setScrollLocked],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      setScrollLocked(false);
      setPreview(null);
    };
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, [setScrollLocked]);

  const handleCopy = async () => {
    if (!preview) return;
    try {
      await navigator.clipboard.writeText(preview.message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const value = useMemo(() => ({ openWhatsApp }), [openWhatsApp]);
  const preparedUrl = preview ? buildWhatsAppUrl(preview.message) : "";

  return (
    <WhatsAppContext.Provider value={value}>
      {children}

      <dialog
        ref={dialogRef}
        className="glass-strong m-auto w-[min(92vw,34rem)] rounded-2xl p-0 text-bone backdrop:bg-black/75"
        aria-labelledby="wa-preview-title"
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current.close();
        }}
      >
        {preview && (
          <div className="p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-electric/15 text-electric-soft ring-1 ring-electric/40">
                  <MessageCircle className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="hud-label text-electric-soft">Prepared Enquiry</p>
                  <h3 id="wa-preview-title" className="font-display text-2xl font-extrabold uppercase tracking-wide">
                    {preview.title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="rounded-full p-2 text-ash transition hover:bg-bone/10 hover:text-bone"
                aria-label="Close WhatsApp preview"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="mt-5 flex items-start gap-3 rounded-xl border border-electric/35 bg-electric/10 p-3.5 text-xs leading-relaxed text-bone/90">
              <ShieldAlert className="mt-0.5 size-4 shrink-0 text-electric-soft" aria-hidden="true" />
              <div>
                <p className="font-semibold text-electric-soft">Demo Mode Active — Not Sent</p>
                <p className="mt-0.5 text-ash">
                  Target contact <span className="font-mono text-bone">{GYM_CONFIG.contact.phoneDisplay}</span> is a demo
                  placeholder, so no message was sent. Update <span className="font-mono text-bone">lib/gymConfig.ts</span>{" "}
                  and set <span className="font-mono text-bone">isDemo: false</span> before launch to open live WhatsApp.
                </p>
              </div>
            </div>

            <div className="mt-4">
              <p className="hud-label mb-2 text-ash">Pre-written WhatsApp message</p>
              <pre className="max-h-48 overflow-y-auto whitespace-pre-wrap rounded-xl border border-bone/10 bg-charcoal/80 p-4 font-sans text-sm leading-relaxed text-bone/90">
                {preview.message}
              </pre>
            </div>

            <p className="mt-3 truncate font-mono text-[11px] text-ash" title={preparedUrl}>
              Ready link: {preparedUrl}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 rounded-full border border-electric/40 bg-navy px-5 py-2.5 text-sm font-semibold text-bone transition hover:border-electric hover:bg-electric/15"
              >
                {copied ? <Check className="size-4 text-electric-soft" /> : <Copy className="size-4" />}
                {copied ? "Copied message" : "Copy message"}
              </button>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="neon-btn rounded-full px-6 py-2.5 text-sm font-semibold"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </dialog>
    </WhatsAppContext.Provider>
  );
}
