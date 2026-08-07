"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let done = false;
    const reveal = () => {
      if (done) return;
      done = true;
      setVisible(true);
      cleanup();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) reveal();
      },
      { threshold: 0.1, rootMargin: "0px 0px -10px 0px" }
    );
    observer.observe(el);

    // Backup check: some mobile browsers resize the viewport (address bar
    // show/hide) in ways that don't always re-trigger the observer, which
    // can leave content permanently stuck at opacity-0. A plain scroll/resize
    // check is redundant but guarantees content never stays invisible.
    const checkManually = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 10 && rect.bottom > 0) reveal();
    };

    window.addEventListener("scroll", checkManually, { passive: true });
    window.addEventListener("resize", checkManually, { passive: true });
    checkManually();

    function cleanup() {
      observer.disconnect();
      window.removeEventListener("scroll", checkManually);
      window.removeEventListener("resize", checkManually);
    }

    return cleanup;
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}
      className={`transition-all duration-700 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-7 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}
