import {
  motion,
  AnimatePresence,
} from "framer-motion";

import {
  useState,
  useRef,
  useEffect,
} from "react";

import gsap from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";




gsap.registerPlugin(ScrollTrigger);

/* =========================
   3D ORB
========================= */


/* =========================
   CUSTOM DROPDOWN
========================= */

const Dropdown = ({
  options,
  defaultValue,
}) => {
  const [open, setOpen] =
    useState(false);

  const [selected, setSelected] =
    useState(defaultValue);

  return (
    <div className="relative min-w-[230px]">
      <motion.button
        whileTap={{
          scale: 0.98,
        }}
        onClick={() =>
          setOpen(!open)
        }
        className="
          w-full
          rounded-2xl
          bg-[#111111]
          border
          border-zinc-800
          px-6
          py-4
          flex
          items-center
          justify-between
          uppercase
          tracking-[0.15em]
          text-sm
          font-bold
          backdrop-blur-md
        "
      >
        <span>{selected}</span>

        <motion.span
          animate={{
            rotate: open
              ? 180
              : 0,
          }}
          transition={{
            duration: 0.3,
          }}
          className="
            material-symbols-outlined
          "
        >
          expand_more
        </motion.span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{
              opacity: 0,
              y: -10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -10,
            }}
            transition={{
              duration: 0.25,
            }}
            className="
              absolute
              top-[110%]
              left-0
              w-full
              overflow-hidden
              rounded-2xl
              border
              border-zinc-800
              bg-[#111111]
              backdrop-blur-xl
              z-50
            "
          >
            {options.map((item) => (
              <button
                key={item}
                onClick={() => {
                  setSelected(item);

                  setOpen(false);
                }}
                className="
                  w-full
                  px-6
                  py-4
                  text-left
                  uppercase
                  text-sm
                  tracking-wider
                  hover:bg-[#FF5F05]
                  hover:text-black
                  transition-all
                  duration-300
                "
              >
                {item}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* =========================
   PAGE
========================= */

const Classes = () => {
  const sectionRef = useRef(null);

useEffect(() => {
  const ctx = gsap.context(() => {
    gsap.fromTo(
      ".reveal-card",

      {
        y: 40,
        opacity: 0.85,
      },

      {
        y: 0,
        opacity: 1,

        stagger: 0.12,

        duration: 1,

        ease: "power3.out",

        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
        },
      }
    );

    gsap.fromTo(
      ".heading-reveal",

      {
        y: 30,
        opacity: 0.9,
      },

      {
        y: 0,
        opacity: 1,

        duration: 1,

        ease: "power3.out",

        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
        },
      }
    );
  });

  return () => ctx.revert();
}, []);

  return (
    <>

      <main
        ref={sectionRef}
        className="
          relative
          overflow-hidden
          bg-black
          text-white
          pt-20
        "
      >
        {/* GLOBAL GLOW */}
        <div
          className="
            absolute
            top-0
            left-1/2
            -translate-x-1/2
            w-[900px]
            h-[900px]
            bg-[#FF5F05]/10
            blur-[180px]
            rounded-full
            pointer-events-none
          "
        />

        {/* HERO */}
        <section
          className="
            relative
            min-h-screen
            flex
            items-center
            overflow-hidden
            px-6
          "
        >
          {/* IMAGE */}
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop"
              className="
                w-full
                h-full
                object-cover
                opacity-20
                scale-110
              "
            />

            <div
              className="
                absolute
                inset-0
                bg-gradient-to-r
                from-black
                via-black/80
                to-transparent
              "
            />
          </div>

{/* HERO GLOW */}
<div
  className="
    absolute
    top-0
    right-0
    w-[700px]
    h-[700px]
    rounded-full
    bg-[#FF5F05]/20
    blur-[140px]
    animate-[pulse_6s_ease-in-out_infinite]
  "
/>

{/* GRID */}
<div
  className="
    absolute
    inset-0
    opacity-[0.05]
    [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)]
    [background-size:80px_80px]
  "
/>

          {/* CONTENT */}
          <motion.div
            initial={{
              opacity: 0,
              y: 80,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1,
            }}
            className="
              relative
              z-10
              max-w-[1440px]
              mx-auto
              w-full
            "
          >
            <span
              className="
                uppercase
                tracking-[0.3em]
                text-[#FF5F05]
                font-bold
                text-sm
              "
            >
              Weekly Training Programs
            </span>

            <h1
              className="
                mt-8
                text-5xl
                sm:text-6xl
                md:text-8xl
                lg:text-[120px]
                font-black
                uppercase
                tracking-[-0.08em]
                leading-[0.9]
                max-w-5xl
              "
            >
              Elite Class
              <span className="block text-[#FF5F05]">
                Experience
              </span>
            </h1>

            <p
              className="
                mt-8
                text-zinc-400
                text-lg
                md:text-xl
                leading-relaxed
                max-w-2xl
              "
            >
              Performance-driven sessions
              engineered for strength,
              endurance, mobility, and elite
              athletic conditioning.
            </p>

            {/* BUTTONS */}
            <div
              className="
                mt-12
                flex
                flex-wrap
                gap-5
              "
            >
              <motion.button
                whileHover={{
                  scale: 1.04,
                  y: -4,
                }}
                whileTap={{
                  scale: 0.97,
                }}
                className="
                  bg-[#FF5F05]
                  text-black
                  px-10
                  py-5
                  rounded-2xl
                  uppercase
                  font-black
                  tracking-[0.2em]
                  shadow-[0_0_40px_rgba(255,95,5,0.4)]
                "
              >
                Book Classes
              </motion.button>

              <motion.button
                whileHover={{
                  scale: 1.04,
                  y: -4,
                }}
                whileTap={{
                  scale: 0.97,
                }}
                className="
                  border
                  border-zinc-700
                  bg-white/[0.03]
                  backdrop-blur-md
                  px-10
                  py-5
                  rounded-2xl
                  uppercase
                  font-black
                  tracking-[0.2em]
                "
              >
                Explore Programs
              </motion.button>
            </div>
          </motion.div>
        </section>

        {/* FILTERS */}
        <section
          className="
            sticky
            top-20
            z-40
            border-y
            border-zinc-900
            bg-black/60
            backdrop-blur-xl
          "
        >
          <div
            className="
              max-w-[1440px]
              mx-auto
              px-6
              py-6
              flex
              flex-col
              xl:flex-row
              gap-6
              items-center
              justify-between
            "
          >
            {/* DROPDOWNS */}
            <div
              className="
                flex
                flex-wrap
                gap-4
              "
            >
              <Dropdown
                defaultValue="All Coaches"
                options={[
                  "Marcus",
                  "Sarah",
                  "James",
                ]}
              />

              <Dropdown
                defaultValue="Time Of Day"
                options={[
                  "Morning",
                  "Afternoon",
                  "Evening",
                ]}
              />

              <Dropdown
                defaultValue="Difficulty"
                options={[
                  "Beginner",
                  "Intermediate",
                  "Elite",
                ]}
              />
            </div>

            {/* TOGGLE */}
            <div
              className="
                flex
                overflow-hidden
                rounded-2xl
                border
                border-zinc-800
              "
            >
              <button
                className="
                  bg-[#FF5F05]
                  text-black
                  px-8
                  py-4
                  uppercase
                  font-black
                  tracking-[0.15em]
                "
              >
                List View
              </button>

              <button
                className="
                  px-8
                  py-4
                  uppercase
                  font-bold
                  text-zinc-500
                  bg-[#111111]
                "
              >
                Calendar
              </button>
            </div>
          </div>
        </section>

        {/* CLASSES */}
        <section
          className="
            relative
            py-32
            px-6
          "
        >
          <div
            className="
              max-w-[1440px]
              mx-auto
              space-y-32
            "
          >
            {/* HEADER */}
            <div className="heading-reveal">
              <span
                className="
                  uppercase
                  tracking-[0.3em]
                  text-[#FF5F05]
                  font-bold
                  text-sm
                "
              >
                Featured Sessions
              </span>

              <h2
                className="
                  mt-6
                  text-5xl
                  md:text-7xl
                  font-black
                  uppercase
                  tracking-[-0.07em]
                "
              >
                High Intensity
              </h2>
            </div>

            {/* GRID */}
            <div
              className="
                grid
                grid-cols-1
                lg:grid-cols-3
                gap-8
              "
            >
              {[1, 2, 3].map(
                (item, index) => (
                  <motion.div
                    key={index}
                    whileHover={{
                      y: -12,
                    }}
                    className="
                      reveal-card
                      rounded-[36px]
                      overflow-hidden
                      border
                      border-zinc-800
                      bg-[#111111]
                      group
                    "
                  >
                    {/* IMAGE */}
                    <div
                      className="
                        relative
                        h-[320px]
                        overflow-hidden
                      "
                    >
                      <motion.img
                        whileHover={{
                          scale: 1.08,
                        }}
                        transition={{
                          duration: 1,
                        }}
                        src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop"
                        className="
                          w-full
                          h-full
                          object-cover
                        "
                      />

                      <div
                        className="
                          absolute
                          inset-0
                          bg-gradient-to-t
                          from-black
                          via-black/40
                          to-transparent
                        "
                      />

                      {/* BADGES */}
                      <div
                        className="
                          absolute
                          top-6
                          left-6
                          flex
                          gap-3
                        "
                      >
                        <span
                          className="
                            bg-[#FF5F05]
                            text-black
                            px-4
                            py-2
                            rounded-full
                            uppercase
                            text-xs
                            font-black
                            tracking-[0.2em]
                          "
                        >
                          Elite
                        </span>

                        <span
                          className="
                            bg-black/70
                            backdrop-blur-md
                            px-4
                            py-2
                            rounded-full
                            uppercase
                            text-xs
                            tracking-[0.2em]
                          "
                        >
                          06:00 AM
                        </span>
                      </div>
                    </div>

                    {/* CONTENT */}
                    <div className="p-8">
                      <h3
                        className="
                          text-4xl
                          font-black
                          uppercase
                          tracking-[-0.05em]
                        "
                      >
                        HIIT Power Hour
                      </h3>

                      <p
                        className="
                          mt-5
                          text-zinc-400
                          leading-relaxed
                        "
                      >
                        High-intensity metabolic
                        conditioning focused on
                        explosive movement and
                        elite endurance training.
                      </p>

                      {/* COACH */}
                      <div
                        className="
                          mt-8
                          flex
                          items-center
                          gap-4
                        "
                      >
                        <motion.img
                          whileHover={{
                            scale: 1.1,
                          }}
                          src="https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=500&auto=format&fit=crop"
                          className="
                            w-14
                            h-14
                            rounded-full
                            object-cover
                            border-2
                            border-[#FF5F05]
                          "
                        />

                        <div>
                          <h4
                            className="
                              uppercase
                              font-black
                            "
                          >
                            Coach Marcus
                          </h4>

                          <p
                            className="
                              text-zinc-500
                              text-sm
                            "
                          >
                            Elite Trainer
                          </p>
                        </div>
                      </div>

                      {/* BUTTON */}
                      <motion.button
                        whileHover={{
                          scale: 1.03,
                          y: -4,
                        }}
                        whileTap={{
                          scale: 0.97,
                        }}
                        className="
                          mt-10
                          w-full
                          rounded-2xl
                          bg-[#FF5F05]
                          text-black
                          py-5
                          uppercase
                          font-black
                          tracking-[0.2em]
                          shadow-[0_0_40px_rgba(255,95,5,0.25)]
                        "
                      >
                        Reserve Spot
                      </motion.button>
                    </div>
                  </motion.div>
                )
              )}
            </div>
          </div>
        </section>

      </main>
    </>
  );
};

export default Classes;