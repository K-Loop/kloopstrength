import { motion } from "framer-motion";

import Navbar from "../components/Navbar";

const Home = () => {
  return (
    <>

      <main
        className="
          relative
          overflow-hidden
          bg-black
          text-white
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

        {/* HERO SECTION */}
        <section
          className="
            relative
            min-h-screen
            flex
            items-center
            overflow-hidden
            px-6
            pt-20
          "
        >
          {/* BG IMAGE */}
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
              className="
                w-full
                h-full
                object-cover
                opacity-30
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

          {/* CONTENT */}
          <div
            className="
              relative
              z-10
              max-w-[1440px]
              mx-auto
              w-full
            "
          >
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
              className="max-w-5xl"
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
                Elite Strength Facility
              </span>

              <h1
                className="
                  mt-8
                  text-5xl
                  sm:text-6xl
                  md:text-8xl
                  lg:text-[120px]
                  leading-[0.9]
                  tracking-[-0.08em]
                  font-black
                  uppercase
                "
              >
                Elevate Your
                <span className="block text-[#FF5F05]">
                  Strength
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
                Welcome to K-Loop Strength.
                Where elite coaching meets
                uncompromising equipment and
                performance-driven training.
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
                <button
                  className="
                    bg-[#FF5F05]
                    text-black
                    px-8
                    md:px-10
                    py-5
                    rounded-2xl
                    text-sm
                    md:text-base
                    uppercase
                    font-black
                    tracking-[0.2em]
                    transition-all
                    duration-300
                    hover:scale-[1.03]
                  "
                >
                  Membership Plans
                </button>

                <button
                  className="
                    border
                    border-zinc-700
                    bg-white/[0.03]
                    backdrop-blur-md
                    text-white
                    px-8
                    md:px-10
                    py-5
                    rounded-2xl
                    text-sm
                    md:text-base
                    uppercase
                    font-black
                    tracking-[0.2em]
                    transition-all
                    duration-300
                    hover:bg-white
                    hover:text-black
                  "
                >
                  View Schedule
                </button>
              </div>
            </motion.div>
          </div>

          {/* SCROLL INDICATOR */}
          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 1.2,
            }}
            className="
              absolute
              bottom-10
              left-1/2
              -translate-x-1/2
              flex
              flex-col
              items-center
              gap-3
              text-zinc-500
            "
          >
            <span
              className="
                uppercase
                tracking-[0.2em]
                text-xs
              "
            >
              Scroll
            </span>

            <div
              className="
                w-[1px]
                h-16
                bg-gradient-to-b
                from-[#FF5F05]
                to-transparent
              "
            />
          </motion.div>
        </section>

        {/* FEATURE GRID */}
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
            "
          >
            <motion.div
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.8,
              }}
              className="
                text-center
                mb-20
              "
            >
              <h2
                className="
                  text-4xl
                  md:text-6xl
                  font-black
                  uppercase
                  tracking-[-0.06em]
                "
              >
                Why Train Here
              </h2>

              <p
                className="
                  mt-6
                  text-zinc-500
                  text-lg
                  max-w-2xl
                  mx-auto
                "
              >
                Premium facilities engineered
                for serious performance and
                elite transformation.
              </p>
            </motion.div>

            {/* GRID */}
            <div
              className="
                grid
                grid-cols-1
                lg:grid-cols-12
                gap-6
              "
            >
              {/* LARGE CARD */}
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
                  duration: 0.7,
                }}
                className="
                  lg:col-span-7
                  rounded-[32px]
                  overflow-hidden
                  border
                  border-zinc-800
                  bg-[#111111]
                  min-h-[500px]
                  relative
                  p-10
                  flex
                  items-end
                "
              >
                <img
                  src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop"
                  className="
                    absolute
                    inset-0
                    w-full
                    h-full
                    object-cover
                    opacity-30
                  "
                />

                <div
                  className="
                    absolute
                    inset-0
                    bg-gradient-to-t
                    from-black
                    via-black/70
                    to-transparent
                  "
                />

                <div className="relative z-10">
                  <span
                    className="
                      uppercase
                      tracking-[0.2em]
                      text-[#FF5F05]
                      text-sm
                      font-bold
                    "
                  >
                    Elite Equipment
                  </span>

                  <h3
                    className="
                      mt-5
                      text-4xl
                      md:text-6xl
                      font-black
                      uppercase
                      tracking-[-0.05em]
                    "
                  >
                    Built For
                    Performance
                  </h3>

                  <p
                    className="
                      mt-6
                      text-zinc-400
                      text-lg
                      leading-relaxed
                      max-w-xl
                    "
                  >
                    Olympic-grade equipment,
                    advanced recovery systems,
                    and elite training spaces
                    engineered for athletes.
                  </p>
                </div>
              </motion.div>

              {/* RIGHT STACK */}
              <div
                className="
                  lg:col-span-5
                  flex
                  flex-col
                  gap-6
                "
              >
                {[
                  {
                    title:
                      "Elite Coaching",
                    desc:
                      "Professional trainers with years of competitive experience.",
                    icon:
                      "psychology",
                  },

                  {
                    title:
                      "Performance Community",
                    desc:
                      "Train alongside dedicated athletes pushing beyond average.",
                    icon:
                      "groups",
                  },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{
                      opacity: 0,
                      y: 40,
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      duration: 0.7,
                      delay: index * 0.1,
                    }}
                    className="
                      flex-1
                      rounded-[32px]
                      border
                      border-zinc-800
                      bg-[#111111]
                      p-10
                      flex
                      flex-col
                      justify-between
                    "
                  >
                    <div
                      className="
                        w-16
                        h-16
                        rounded-2xl
                        bg-[#FF5F05]/10
                        flex
                        items-center
                        justify-center
                      "
                    >
                      <span
                        className="
                          material-symbols-outlined
                          text-[#FF5F05]
                          text-4xl
                        "
                      >
                        {item.icon}
                      </span>
                    </div>

                    <div className="mt-10">
                      <h3
                        className="
                          text-3xl
                          font-black
                          uppercase
                        "
                      >
                        {item.title}
                      </h3>

                      <p
                        className="
                          mt-5
                          text-zinc-400
                          leading-relaxed
                          text-lg
                        "
                      >
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SUCCESS STORIES */}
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
                flex
                flex-col
                lg:flex-row
                justify-between
                gap-10
                mb-20
              "
            >
              <motion.div
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
              >
                <span
                  className="
                    uppercase
                    tracking-[0.2em]
                    text-[#FF5F05]
                    text-sm
                    font-bold
                  "
                >
                  Athlete Results
                </span>

                <h2
                  className="
                    mt-5
                    text-4xl
                    md:text-7xl
                    font-black
                    uppercase
                    tracking-[-0.06em]
                  "
                >
                  Success Stories
                </h2>
              </motion.div>

              <p
                className="
                  text-zinc-500
                  text-lg
                  max-w-md
                  leading-relaxed
                "
              >
                Real transformations from
                dedicated members who chose
                elite performance over average
                results.
              </p>
            </div>

            {/* STORIES */}
            <div
              className="
                grid
                grid-cols-1
                md:grid-cols-3
                gap-6
              "
            >
              {[
                {
                  name:
                    "Marcus R.",
                  result:
                    "Added 120lbs to squat in 6 months.",
                },

                {
                  name:
                    "Sarah K.",
                  result:
                    "Completed first Iron Marathon.",
                },

                {
                  name:
                    "James L.",
                  result:
                    "Lost fat while building lean muscle.",
                },
              ].map((story, index) => (
                <motion.div
                  key={index}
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
                    delay: index * 0.1,
                  }}
                  className="
                    relative
                    rounded-[32px]
                    overflow-hidden
                    aspect-[4/5]
                    group
                  "
                >
                  <img
                    src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop"
                    className="
                      w-full
                      h-full
                      object-cover
                      transition-transform
                      duration-700
                      group-hover:scale-110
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
                      p-8
                      flex
                      flex-col
                      justify-end
                    "
                  >
                    <span
                      className="
                        w-max
                        px-4
                        py-2
                        rounded-full
                        bg-[#FF5F05]
                        text-black
                        uppercase
                        text-xs
                        tracking-[0.2em]
                        font-black
                      "
                    >
                      Elite Result
                    </span>

                    <h3
                      className="
                        mt-6
                        text-3xl
                        font-black
                        uppercase
                      "
                    >
                      {story.name}
                    </h3>

                    <p
                      className="
                        mt-4
                        text-zinc-300
                        leading-relaxed
                      "
                    >
                      {story.result}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section
          className="
            relative
            py-40
            px-6
            overflow-hidden
          "
        >
          <div
            className="
              max-w-5xl
              mx-auto
              text-center
              relative
              z-10
            "
          >
            <motion.div
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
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
                  md:text-8xl
                  font-black
                  uppercase
                  tracking-[-0.08em]
                "
              >
                Ready To Peak?
              </h2>

              <p
                className="
                  mt-8
                  text-zinc-400
                  text-lg
                  md:text-xl
                  leading-relaxed
                  max-w-2xl
                  mx-auto
                "
              >
                Experience elite coaching,
                premium equipment, and a
                performance-first community.
              </p>

              <button
                className="
                  mt-12
                  bg-[#FF5F05]
                  text-black
                  px-12
                  py-6
                  rounded-2xl
                  text-lg
                  uppercase
                  font-black
                  tracking-[0.2em]
                  transition-all
                  duration-300
                  hover:scale-[1.03]
                "
              >
                Start Free Trial
              </button>
            </motion.div>
          </div>

          {/* HUGE TEXT */}
          <div
            className="
              absolute
              bottom-0
              left-0
              whitespace-nowrap
              text-[180px]
              font-black
              uppercase
              opacity-[0.03]
              pointer-events-none
              select-none
            "
          >
            K-LOOP STRENGTH
          </div>
        </section>
      </main>

    </>
  );
};

export default Home;