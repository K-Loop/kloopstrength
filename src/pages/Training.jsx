import {
  motion,
} from "framer-motion";

import {
  useEffect,
  useRef,
} from "react";

import gsap from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";


gsap.registerPlugin(
  ScrollTrigger
);

/* =========================
   COACHES
========================= */

const coaches = [
  {
    category:
      "Muscle Gain",

    name:
      "Marcus Thorne",

    role:
      "NASM-CPT, PES Specialist",

    description:
      "Expert in hypertrophy and explosive power development for professional combat athletes.",

    tags: [
      "Bodybuilding",
      "Strength",
    ],

    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBJAMvJepFYTh5pjQ8nBRKSZknUnzhVSy13MuPI8f3yHwvGTf1mWXjky144XqJtz3pRn7w_MP2_TtTWwTttL7eGCCpranmzoIR1hCmGHNeWa8RZ_beZsobqL_T8Pfj9J_JuEYf8lnI85RE9eTUq-UC-THB4RrFRSqzNI45xTl_ugYPxVMCBgQjvHWO90IeWzRP1LNXagmKIzE0TC9WQzYlnxg3RvWLWgWUm5FXS0kyclulRhjy1QWCGanR4UmBbqzgYI53ECpW6sw",
  },

  {
    category:
      "Weight Loss",

    name:
      "Elena Vance",

    role:
      "CSCS, Nutrition Specialist",

    description:
      "Master of metabolic conditioning and long-term sustainable lifestyle transformation.",

    tags: [
      "Metabolic",
      "HIIT",
    ],

    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDEkF7tbRjvzb55oRArRLNTSkhYdU883M5RY13qLD_JH_6W6yFbEtySJLXHMleEfcLW5ycjdfn65qKG-iAFj0Ypxxa8ddZrZuo2SgMSd27t_mtRPcrlqCdrC3_ATquxbb8fkpNJNmaYIjsr-NihoGbkfYhkdDNChtwZ6JdT9IOVfR0QW92TEKTneT2lPbxXhAp_y2BkdBydEvrrGsThOxYu04kXh8gL0FYVpepx2YGSjR16i4XFS2uTiPENuAfK84C5eLxQTR_ymg",
  },

  {
    category:
      "Rehab",

    name:
      "Dr. Jaxson Reed",

    role:
      "DPT, Sports Performance Rehab",

    description:
      "Specializing in injury prevention and biomechanical correction for elite longevity.",

    tags: [
      "Mobility",
      "Prehab",
    ],

    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBQ9Iy-OpS5AQPkhFpDU65nixpWUoMWum9pRrHK8O3pOxImlpiuioE9L0w78Tej-7bVv0VSMfnZ6VSGgz1kAqOqh_Qw8X275I7jILGmrOAvJPn9Ghc-nG2BJwWptlnwM-lgtlDbSoGult0HZsFX8EGB2A1DC6fFes8QWl2w95LfFKY59wGEBvQaE4IEcSeW9qi21X7bR42ARtnrtfyV50lYQLSlqBR_FShzDRQtHZhfeynpKjn0ZRCsHGwfI8KcqUdpFb5B47X9Cg",
  },
];

/* =========================
   TESTIMONIALS
========================= */

const testimonials = [
  {
    initials: "JR",

    name:
      "James Rodriguez",

    role:
      "Amateur Boxer",

    quote:
      "Training at K-Loop Strength completely redefined what I thought was possible. I gained lean muscle while improving endurance dramatically.",
  },

  {
    initials: "SC",

    name:
      "Sarah Chen",

    role:
      "D1 Soccer Athlete",

    quote:
      "The coaching precision and performance systems here helped me recover faster and perform stronger than ever before.",
  },
];

/* =========================
   3D GYM PLATE
========================= */


/* =========================
   PAGE
========================= */

const Training = () => {
  const sectionRef =
    useRef(null);

useEffect(() => {
  const ctx = gsap.context(() => {
    gsap.fromTo(
      ".reveal-up",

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
        {/* GLOW */}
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
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGb2xAUcxEW7nRS3F7noGTjEnCybfQ4nDHZg6MlTNXkGdrXmfud_KBqMw7wWYZAV3nh_wp_r0pux7gaPeOMezpEuF9R8aLv_Rvs2oF4I-xwjwbckyqj--uGy739-ZJOdVL_meu-MW5QtYK9zrxJEYp_T9-ZHGh3pCNjHk2wyI9qQuSe-LjI4KLpxsoG4hEhLDMKNOcgOPe43cxWLdRxOx_6YYq1P6oy__pUcuT4bs6zTYSLCObUbR4NvXpm77VZROuJiUeBsZT5g"
              className="
                w-full
                h-full
                object-cover
                grayscale
                opacity-40
              "
            />

            <div
              className="
                absolute
                inset-0
                bg-gradient-to-r
                from-black
                via-black/70
                to-transparent
              "
            />
          </div>


{/* ANIMATED GRADIENT */}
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
    animate-pulse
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
              y: 60,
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
            <div className="max-w-5xl">
              <span
                className="
                  uppercase
                  tracking-[0.3em]
                  text-[#FF5F05]
                  text-sm
                  font-bold
                "
              >
                Elite Coaching
              </span>

              <h1
                className="
                  mt-8
                  text-4xl
                  sm:text-6xl
                  md:text-8xl
                  lg:text-[110px]
                  font-black
                  uppercase
                  tracking-[-0.08em]
                  leading-[0.9]
                "
              >
                Meet Your
                <span className="block text-[#FF5F05] italic">
                  Transformation
                </span>
                Coaches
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
                Elite performance
                isn't found,
                it's forged.
                Our coaching
                staff combines
                scientific precision
                with relentless
                intensity.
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
                  className="
                    bg-[#FF5F05]
                    text-black
                    px-10
                    py-5
                    rounded-2xl
                    uppercase
                    font-black
                    tracking-[0.2em]
                  "
                >
                  Book Consultation
                </motion.button>

                <motion.button
                  whileHover={{
                    scale: 1.04,
                    y: -4,
                  }}
                  className="
                    border
                    border-white
                    px-10
                    py-5
                    rounded-2xl
                    uppercase
                    font-black
                    tracking-[0.2em]
                  "
                >
                  View Results
                </motion.button>
              </div>
            </div>
          </motion.div>
        </section>

        {/* PHILOSOPHY */}
        <section
          className="
            py-32
            px-6
          "
        >
          <div
            className="
              max-w-[1440px]
              mx-auto
              grid
              grid-cols-1
              lg:grid-cols-12
              gap-6
            "
          >
            {/* LEFT */}
            <motion.div
              initial={{
                opacity: 0,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              className="
                reveal-up
                lg:col-span-8
                rounded-[36px]
                bg-[#1a1a1a]
                border
                border-zinc-800
                p-12
              "
            >
              <h2
                className="
                  text-4xl
                  md:text-7xl
                  font-black
                  uppercase
                  tracking-[-0.07em]
                "
              >
                Our Philosophy
              </h2>

              <div
                className="
                  grid
                  md:grid-cols-2
                  gap-10
                  mt-14
                "
              >
                {[
                  {
                    no: "01",

                    title:
                      "Scientific Rigor",

                    desc:
                      "Every program is rooted in biomechanics and metabolic data tailored to your physiology.",
                  },

                  {
                    no: "02",

                    title:
                      "Mental Resilience",

                    desc:
                      "Physical strength is a byproduct of mental grit and disciplined execution.",
                  },
                ].map(
                  (
                    item,
                    index
                  ) => (
                    <div
                      key={index}
                    >
                      <span
                        className="
                          text-[#FF5F05]
                          text-5xl
                          font-black
                        "
                      >
                        {item.no}
                      </span>

                      <h3
                        className="
                          mt-5
                          text-3xl
                          font-black
                          uppercase
                        "
                      >
                        {item.title}
                      </h3>

                      <p
                        className="
                          mt-4
                          text-zinc-400
                          leading-relaxed
                        "
                      >
                        {item.desc}
                      </p>
                    </div>
                  )
                )}
              </div>
            </motion.div>

            {/* RIGHT */}
            <motion.div
              initial={{
                opacity: 0,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: 0.1,
              }}
              className="
                reveal-up
                lg:col-span-4
                rounded-[36px]
                bg-[#FF5F05]
                p-12
                flex
                flex-col
                justify-end
              "
            >
              <h3
                className="
                  text-4xl
                  font-black
                  uppercase
                  leading-[0.9]
                  text-black
                "
              >
                Performance
                Without
                Compromise
              </h3>

              <span
                className="
                  material-symbols-outlined
                  text-black
                  text-7xl
                  mt-10
                "
              >
                bolt
              </span>
            </motion.div>
          </div>
        </section>

        {/* COACHES */}
        <section
          className="
            py-32
            px-6
          "
        >
          <div
            className="
              max-w-[1440px]
              mx-auto
            "
          >
            <div
              className="
                flex
                items-end
                gap-10
                mb-20
              "
            >
              <h2
                className="
                  text-2xl
                  md:text-2xl
                  font-black
                  uppercase
                  tracking-[-0.07em]
                  whitespace-nowrap
                "
              >
                The Elite Team
              </h2>

              <div
                className="
                  h-[1px]
                  w-full
                  bg-zinc-800
                  hidden
                  md:block
                "
              />

              <span
                className="
                  text-zinc-500
                  uppercase
                  tracking-[0.2em]
                  text-sm
                  font-bold
                "
              >
                Select Your Path
              </span>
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
              {coaches.map(
                (
                  coach,
                  index
                ) => (
                  <motion.div
                    key={index}
                    whileHover={{
                      y: -12,
                    }}
                    className="
                      reveal-up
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
                        overflow-hidden
                        aspect-[3/4]
                      "
                    >
                      <motion.img
                        whileHover={{
                          scale: 1.08,
                        }}
                        transition={{
                          duration: 1,
                        }}
                        src={
                          coach.image
                        }
                        className="
                          w-full
                          h-full
                          object-cover
                          grayscale
                          group-hover:grayscale-0
                        "
                      />

                      <div
                        className="
                          absolute
                          inset-0
                          bg-gradient-to-t
                          from-black
                          via-black/30
                          to-transparent
                        "
                      />

                      <div
                        className="
                          absolute
                          top-6
                          left-6
                          bg-[#FF5F05]
                          text-black
                          px-4
                          py-2
                          rounded-full
                          uppercase
                          text-xs
                          tracking-[0.2em]
                          font-black
                        "
                      >
                        {
                          coach.category
                        }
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
                        {
                          coach.name
                        }
                      </h3>

                      <p
                        className="
                          mt-3
                          text-zinc-500
                          italic
                        "
                      >
                        {
                          coach.role
                        }
                      </p>

                      <p
                        className="
                          mt-6
                          text-zinc-400
                          leading-relaxed
                        "
                      >
                        {
                          coach.description
                        }
                      </p>

                      {/* TAGS */}
                      <div
                        className="
                          mt-8
                          flex
                          flex-wrap
                          gap-3
                        "
                      >
                        {coach.tags.map(
                          (
                            tag,
                            i
                          ) => (
                            <span
                              key={
                                i
                              }
                              className="
                                px-4
                                py-2
                                rounded-full
                                bg-zinc-900
                                border
                                border-zinc-800
                                uppercase
                                text-xs
                                tracking-[0.2em]
                                font-bold
                              "
                            >
                              {
                                tag
                              }
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  </motion.div>
                )
              )}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section
          className="
            py-32
            px-6
            bg-[#0d0d0d]
            border-y
            border-zinc-900
          "
        >
          <div
            className="
              max-w-[1440px]
              mx-auto
            "
          >
            <div
              className="
                text-center
                mb-20
              "
            >
              <span
                className="
                  uppercase
                  tracking-[0.3em]
                  text-[#FF5F05]
                  text-sm
                  font-bold
                "
              >
                Athlete Results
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
                Elite Results
              </h2>
            </div>

            <div
              className="
                grid
                grid-cols-1
                md:grid-cols-2
                gap-10
              "
            >
              {testimonials.map(
                (
                  item,
                  index
                ) => (
                  <motion.div
                    key={index}
                    whileHover={{
                      y: -8,
                    }}
                    className="
                      reveal-up
                      rounded-[36px]
                      border-l-4
                      border-[#FF5F05]
                      bg-[#1a1a1a]
                      p-12
                    "
                  >
                    {/* STARS */}
                    <div
                      className="
                        flex
                        gap-1
                        text-[#FF5F05]
                        mb-8
                      "
                    >
                      {[
                        1,
                        2,
                        3,
                        4,
                        5,
                      ].map(
                        (
                          star
                        ) => (
                          <span
                            key={
                              star
                            }
                            className="
                              material-symbols-outlined
                            "
                          >
                            star
                          </span>
                        )
                      )}
                    </div>

                    <p
                      className="
                        text-xl
                        md:text-2xl
                        italic
                        leading-relaxed
                      "
                    >
                      "
                      {
                        item.quote
                      }
                      "
                    </p>

                    <div
                      className="
                        mt-10
                        flex
                        items-center
                        gap-4
                      "
                    >
                      <div
                        className="
                          w-14
                          h-14
                          rounded-full
                          bg-zinc-800
                          flex
                          items-center
                          justify-center
                          text-[#FF5F05]
                          font-black
                        "
                      >
                        {
                          item.initials
                        }
                      </div>

                      <div>
                        <h4
                          className="
                            uppercase
                            font-black
                            tracking-wide
                          "
                        >
                          {
                            item.name
                          }
                        </h4>

                        <p
                          className="
                            text-zinc-500
                          "
                        >
                          {
                            item.role
                          }
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )
              )}
            </div>
          </div>
        </section>

        {/* CONSULTATION */}
        <section
          className="
            py-32
            px-6
          "
        >
          <div
            className="
              max-w-[1440px]
              mx-auto
              grid
              grid-cols-1
              lg:grid-cols-2
              gap-24
              items-center
            "
          >
            {/* LEFT */}
            <motion.div
              initial={{
                opacity: 0,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              className="
                reveal-up
              "
            >
              <span
                className="
                  uppercase
                  tracking-[0.3em]
                  text-[#FF5F05]
                  text-sm
                  font-bold
                "
              >
                Start Today
              </span>

              <h2
                className="
                  mt-6
                  text-5xl
                  md:text-7xl
                  font-black
                  uppercase
                  tracking-[-0.07em]
                  leading-[0.9]
                "
              >
                The First Move
                <span className="block text-[#FF5F05]">
                  Is Yours
                </span>
              </h2>

              <p
                className="
                  mt-8
                  text-zinc-400
                  text-lg
                  leading-relaxed
                  max-w-xl
                "
              >
                Book your
                complimentary
                performance
                assessment and
                build the blueprint
                for your evolution.
              </p>
            </motion.div>

            {/* FORM */}
            <motion.div
              initial={{
                opacity: 0,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              className="
                reveal-up
                rounded-[36px]
                border
                border-zinc-800
                bg-[#111111]
                p-10
              "
            >
              <form className="space-y-8">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="
                    w-full
                    bg-transparent
                    border-b
                    border-zinc-700
                    py-4
                    outline-none
                    focus:border-[#FF5F05]
                  "
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="
                    w-full
                    bg-transparent
                    border-b
                    border-zinc-700
                    py-4
                    outline-none
                    focus:border-[#FF5F05]
                  "
                />

                <textarea
                  rows="4"
                  placeholder="Tell us about your goals"
                  className="
                    w-full
                    bg-transparent
                    border-b
                    border-zinc-700
                    py-4
                    outline-none
                    resize-none
                    focus:border-[#FF5F05]
                  "
                />

                <motion.button
                  whileHover={{
                    scale: 1.03,
                    y: -3,
                  }}
                  className="
                    w-full
                    bg-[#FF5F05]
                    text-black
                    py-5
                    rounded-2xl
                    uppercase
                    tracking-[0.2em]
                    font-black
                  "
                >
                  Request Consultation
                </motion.button>
              </form>
            </motion.div>
          </div>
        </section>

      </main>
    </>
  );
};

export default Training;