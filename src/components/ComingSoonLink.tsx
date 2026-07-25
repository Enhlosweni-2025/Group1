"use client";

import { useState } from "react";

export default function ComingSoonLink({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [show, setShow] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setShow(true);
          setTimeout(() => setShow(false), 2500);
        }}
        className={className}
      >
        {children}
      </button>
      {show && (
        <div className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper shadow-lg transition-opacity duration-300">
          Company profile coming soon
        </div>
      )}
    </>
  );
}
