"use client";

import React, { useRef, useState, useEffect } from "react";

type FadeInSectionProps = {
  children: React.ReactNode;
  options?: {
    threshold: number;
    rootMargin: string;
    once: boolean;
    enabled: boolean;
  };
  sectionId?: string;
};

/**
 * A Higher-Order Component that fades in its wrapped component
 * when it scrolls into the viewport.
 *
 * @param {React.Component} WrappedComponent - The component to wrap.
 * @param {object} options - Intersection observer options.
 *   - threshold (number): fraction of component that must be visible
 *   - rootMargin (string): margin around the root
 *   - once (boolean): if true, stops observing after first entry
 * @returns A component that fades in on scroll.
 */
export function FadeInSection({
  children,
  options = {
    threshold: 0.1,
    rootMargin: "0px",
    once: true,
    enabled: true,
  },
  sectionId,
}: FadeInSectionProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!options.enabled) {
      return;
    }

    const element = ref.current;

    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (options.once) {
            observer.unobserve(element);
          }
        } else if (!options.once) {
          // If once = false, fade out again when leaving viewport
          setIsVisible(false);
        }
      },
      {
        threshold: options.threshold,
        rootMargin: options.rootMargin,
      },
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [options.threshold, options.rootMargin, options.once, options?.enabled]);

  return (
    <div
      ref={ref}
      id={sectionId ?? undefined}
      className="h-full transition-all duration-1000 ease-in-out"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(20px)",
      }}
    >
      {children}
    </div>
  );
}
