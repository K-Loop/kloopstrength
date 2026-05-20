import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import Lenis from "@studio-freight/lenis";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";

import { Menu, X } from "lucide-react";

const navLinks = [
  {
    name: "Memberships",
    path: "/memberships",
  },
  {
    name: "Classes",
    path: "/classes",
  },
  {
    name: "Training",
    path: "/training",
  },
  {
    name: "Blog",
    path: "/blog",
  },
  {
    name: "Contact",
    path: "/contact",
  },
];

function FloatingOrb() {
  const meshRef = useRef();

  useFrame((state) => {
    if (!meshRef.current) return;

    meshRef.current.rotation.x =
      state.clock.elapsedTime * 0.2;

    meshRef.current.rotation.y =
      state.clock.elapsedTime * 0.3;
  });

  return (
    <Float
      speed={2}
      rotationIntensity={2}
      floatIntensity={3}
    >
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#FF5F05"
          wireframe
        />
      </mesh>
    </Float>
  );
}

const Navbar = () => {
  const location = useLocation();

  const [menuOpen, setMenuOpen] =
    useState(false);

  const navbarRef = useRef(null);

  useEffect(() => {

    // SCROLL EFFECT
    const handleScroll = () => {
      if (!navbarRef.current) return;

      if (window.scrollY > 50) {
        navbarRef.current.classList.add(
          "bg-black/95",
          "shadow-2xl"
        );
      } else {
        navbarRef.current.classList.remove(
          "bg-black/95",
          "shadow-2xl"
        );
      }
    };

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <motion.nav
        ref={navbarRef}
        initial={{
          y: -80,
          opacity: 0,
        }}
        animate={{
          y: 0,
          opacity: 1,
        }}
        transition={{
          duration: 0.8,
          ease: "easeOut",
        }}
        className="
          fixed
          top-0
          left-0
          w-full
          h-20
          bg-black/80
          backdrop-blur-md
          border-b
          border-zinc-800
          z-[999]
          transition-all
          duration-500
        "
      >
        <div
          className="
            max-w-[1440px]
            mx-auto
            px-4
            sm:px-6
            lg:px-8
            h-full
            flex
            items-center
            justify-between
          "
        >
          {/* LOGO */}
          <motion.div
            whileHover={{
              scale: 1.05,
            }}
            className="relative"
          >
            <Link
              to="/"
              className="
                text-lg
                sm:text-xl
                md:text-2xl
                font-black
                italic
                text-white
                tracking-[0.25em]
                uppercase
                relative
                z-10
              "
            >
              K-Loop Strength
            </Link>

            {/* 3D ORB */}
            <div
              className="
                absolute
                -top-10
                -left-12
                w-24
                h-24
                opacity-40
                pointer-events-none
              "
            >
              <div
  className="
    absolute
    -top-10
    -left-10
    w-24
    h-24
    rounded-full
    bg-[#FF5F05]/30
    blur-3xl
    animate-pulse
  "
/>
            </div>
          </motion.div>

          {/* DESKTOP NAV */}
          <div
            className="
              hidden
              lg:flex
              items-center
              gap-8
            "
          >
            {navLinks.map((item, index) => {
              const isActive =
                location.pathname === item.path;

              return (
                <motion.div
                  key={item.name}
                  initial={{
                    opacity: 0,
                    y: -20,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: index * 0.1,
                  }}
                  whileHover={{
                    scale: 1.05,
                  }}
                >
                  <Link
                    to={item.path}
                    className={`
                      relative
                      uppercase
                      text-sm
                      font-black
                      tracking-wider
                      transition-all
                      duration-300
                      ${
                        isActive
                          ? "text-white"
                          : "text-zinc-400 hover:text-white"
                      }
                    `}
                  >
                    {item.name}

                    {/* ACTIVE TAB */}
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="
                          absolute
                          -bottom-2
                          left-0
                          w-full
                          h-[2px]
                          bg-[#FF5F05]
                        "
                      />
                    )}
                  </Link>
                </motion.div>
              );
            })}
          </div>

          {/* RIGHT SECTION */}
          <div className="flex items-center gap-4">
            {/* CTA BUTTON */}
            <motion.button
              whileHover={{
                scale: 1.05,
              }}
              whileTap={{
                scale: 0.95,
              }}
              className="
                hidden
                sm:block
                bg-[#FF5F05]
                text-black
                px-5
                py-2.5
                uppercase
                font-black
                rounded-full
                hover:shadow-[0_0_25px_rgba(255,95,5,0.5)]
                transition-all
                duration-300
              "
            >
              Join Now
            </motion.button>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() =>
                setMenuOpen(!menuOpen)
              }
              className="
                lg:hidden
                text-white
                z-[1000]
              "
            >
              {menuOpen ? (
                <X size={30} />
              ) : (
                <Menu size={30} />
              )}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{
              opacity: 0,
              x: "100%",
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            exit={{
              opacity: 0,
              x: "100%",
            }}
            transition={{
              duration: 0.5,
              ease: "easeInOut",
            }}
            className="
              fixed
              top-0
              right-0
              w-full
              will-change-transform
transform-gpu     
              sm:w-[400px]
              h-screen
              bg-black/95
              backdrop-blur-2xl
              z-[998]
              flex
              flex-col
              justify-center
              px-10
            "
          >
            <div className="flex flex-col gap-8">
              {navLinks.map((item, index) => {
                const isActive =
                  location.pathname === item.path;

                return (
                  <motion.div
                    key={item.name}
                    initial={{
                      opacity: 0,
                      x: 100,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{
                      delay: index * 0.1,
                    }}
                  >
                    <Link
                      to={item.path}
                      onClick={() =>
                        setMenuOpen(false)
                      }
                      className={`
                        text-3xl
                        font-black
                        uppercase
                        tracking-widest
                        transition-all
                        duration-300
                        ${
                          isActive
                            ? "text-[#FF5F05]"
                            : "text-white/70 hover:text-white"
                        }
                      `}
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                );
              })}

              <motion.button
                whileTap={{
                  scale: 0.95,
                }}
                className="
                  mt-8
                  bg-[#FF5F05]
                  text-black
                  py-4
                  rounded-full
                  font-black
                  uppercase
                  tracking-widest
                "
              >
                Join Now
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;