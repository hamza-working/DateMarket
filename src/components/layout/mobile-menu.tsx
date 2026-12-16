"use client";

import * as React from "react";
import { Menu, X } from "lucide-react";

/**
 * Mobile navigation drawer built on the native <dialog> element, which gives
 * us a focus trap, Escape-to-close and an inert background for free.
 */
export function MobileMenu({
  openLabel,
  closeLabel,
  children,
}: {
  openLabel: string;
  closeLabel: string;
  children: React.ReactNode;
}) {
  const ref = React.useRef<HTMLDialogElement>(null);
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <button
        type="button"
        aria-label={openLabel}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          ref.current?.showModal();
          setOpen(true);
        }}
        className="rounded-full p-2 text-brand-900 hover:bg-brand-100 md:hidden"
      >
        <Menu className="h-6 w-6" aria-hidden="true" />
      </button>

      <dialog
        ref={ref}
        aria-label={openLabel}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) ref.current?.close();
        }}
        className="m-0 ms-auto h-dvh max-h-none w-[min(88vw,22rem)] max-w-none bg-ivory p-0 text-stone-900 shadow-2xl backdrop:bg-brand-950/50"
      >
        <div
          className="flex h-full flex-col overflow-y-auto p-5"
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) ref.current?.close();
          }}
        >
          <button
            type="button"
            aria-label={closeLabel}
            onClick={() => ref.current?.close()}
            className="mb-4 self-end rounded-full p-2 text-brand-900 hover:bg-brand-100"
          >
            <X className="h-6 w-6" aria-hidden="true" />
          </button>
          {children}
        </div>
      </dialog>
    </>
  );
}
