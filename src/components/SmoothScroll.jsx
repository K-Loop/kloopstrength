import { useEffect, useRef } from "react";
import Lenis from "@studio-freight/lenis";

const SmoothScroll = () => {
  const lenisRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    // Prevent duplicate instance
    if (lenisRef.current) return;

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      smoothTouch: false,
    });

    lenisRef.current = lenis;

    const raf = (time) => {
      lenis.raf(time);

      rafRef.current =
        requestAnimationFrame(raf);
    };

    rafRef.current =
      requestAnimationFrame(raf);

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(
          rafRef.current
        );
      }

      lenis.destroy();

      lenisRef.current = null;
    };
  }, []);

  return null;
};

export default SmoothScroll;