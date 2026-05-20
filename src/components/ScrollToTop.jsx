import { useEffect } from "react";
import {
  useLocation,
  useNavigationType,
} from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  const navigationType =
    useNavigationType();

  useEffect(() => {
    // Delay slightly so route renders first
    const timer = setTimeout(() => {
      if (window.lenis) {
        window.lenis.scrollTo(0, {
          duration: 1.5,
          immediate: false,
        });
      } else {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      }
    }, 50);

    return () => clearTimeout(timer);
  }, [pathname, navigationType]);

  return null;
};

export default ScrollToTop;