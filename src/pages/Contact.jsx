import {
  motion,
  useScroll,
  useTransform,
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

const Contact = () => {
  const sectionRef =
    useRef(null);

  /* FRAMER SCROLL */
  const {
    scrollYProgress,
  } = useScroll();

  const glowY =
    useTransform(
      scrollYProgress,
      [0, 1],
      [0, 180]
    );

  /* GSAP */
  useEffect(() => {
    const ctx = gsap.context(() => {

      /* HERO */
      gsap.fromTo(
        ".hero-reveal",

        {
          y: 100,
          opacity: 0,
        },

        {
          y: 0,
          opacity: 1,

          duration: 1.3,

          ease:
            "power4.out",
        }
      );

      /* CARDS */
      gsap.utils
        .toArray(
          ".reveal-card"
        )
        .forEach(
          (
            card,
            index
          ) => {
            gsap.fromTo(
              card,

              {
                y: 120,
                opacity: 0,
                scale: 0.96,
              },

              {
                y: 0,
                opacity: 1,
                scale: 1,

                duration: 1.2,

                ease:
                  "power4.out",

                scrollTrigger: {
                  trigger:
                    card,

                  start:
                    "top 88%",

                  scrub: 1,
                },

                delay:
                  index * 0.05,
              }
            );
          }
        );

      /* MAP PARALLAX */
      gsap.to(
        ".map-image",
        {
          yPercent: 10,

          ease: "none",

          scrollTrigger: {
            trigger:
              ".map-wrapper",

            start:
              "top bottom",

            end:
              "bottom top",

            scrub: 1.5,
          },
        }
      );
    }, sectionRef);

    return () =>
      ctx.revert();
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
          pt-32
        "
      >
        {/* GLOBAL GLOW */}
        <motion.div
          style={{
            y: glowY,
          }}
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

        {/* GRID */}
        <div
          className="
            absolute
            inset-0
            opacity-[0.04]
            [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)]
            [background-size:80px_80px]
          "
        />

        {/* HERO */}
        <header
          className="
            hero-reveal
            relative
            z-10
            max-w-[1440px]
            mx-auto
            px-6
            md:px-8
            mb-24
          "
        >
          <motion.span
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.1,
            }}
            className="
              text-[#FF5F05]
              uppercase
              tracking-[0.3em]
              font-bold
              text-sm
              block
              mb-6
            "
          >
            Start Your Journey
          </motion.span>

          <motion.h1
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
              text-5xl
              sm:text-6xl
              md:text-8xl
              lg:text-[110px]
              font-black
              uppercase
              leading-[0.9]
              tracking-[-0.08em]
              max-w-6xl
            "
          >
            Join The
            <span className="block text-[#FF5F05] italic">
              Community
            </span>
            Today
          </motion.h1>

          <motion.p
            initial={{
              opacity: 0,
              y: 40,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.2,
            }}
            className="
              text-zinc-200
              text-lg
              md:text-xl
              max-w-3xl
              leading-relaxed
              mt-8
            "
          >
            Ready to elevate
            your performance?
            Our elite facility
            is designed for
            those who refuse
            to settle.
          </motion.p>

          {/* TAGS */}
          <div
            className="
              mt-14
              flex
              flex-wrap
              gap-5
            "
          >
            {[
              "Performance",
              "Recovery",
              "Strength",
              "Elite Coaching",
            ].map(
              (
                item,
                index
              ) => (
                <motion.div
                  key={index}
                  whileHover={{
                    y: -8,
                    scale: 1.04,
                  }}
                  className="
                    px-6
                    py-4
                    rounded-2xl
                    bg-white/[0.04]
                    border
                    border-zinc-800
                    backdrop-blur-md
                    uppercase
                    tracking-[0.2em]
                    text-sm
                    font-bold
                  "
                >
                  {item}
                </motion.div>
              )
            )}
          </div>
        </header>

        {/* GRID */}
        <section
          className="
            relative
            z-10
            max-w-[1440px]
            mx-auto
            px-6
            md:px-8
            grid
            grid-cols-1
            md:grid-cols-12
            gap-8
          "
        >
          {/* LEFT */}
          <div
            className="
              md:col-span-4
              flex
              flex-col
              gap-8
            "
          >
            {/* HOURS */}
            <motion.div
              whileHover={{
                y: -10,
                scale: 1.01,
              }}
              className="
                reveal-card
                rounded-[36px]
                bg-[#1a1a1a]
                border
                border-zinc-800
                p-10
                shadow-[0_0_40px_rgba(255,95,5,0.08)]
              "
            >
              <h3
                className="
                  text-[#FF5F05]
                  uppercase
                  font-black
                  tracking-[0.2em]
                  mb-10
                "
              >
                Operating Hours
              </h3>

              <div className="space-y-10">
                <div>
                  <p
                    className="
                      uppercase
                      text-sm
                      text-zinc-400
                      font-bold
                      mb-3
                    "
                  >
                    Weekdays
                  </p>

                  <p
                    className="
                      text-5xl
                      font-black
                    "
                  >
                    5 AM - 11 PM
                  </p>
                </div>

                <div
                  className="
                    pt-8
                    border-t
                    border-zinc-800
                  "
                >
                  <p
                    className="
                      uppercase
                      text-sm
                      text-zinc-400
                      font-bold
                      mb-3
                    "
                  >
                    Weekends
                  </p>

                  <p
                    className="
                      text-5xl
                      font-black
                    "
                  >
                    7 AM - 8 PM
                  </p>
                </div>
              </div>
            </motion.div>

            {/* CONTACT */}
            <motion.div
              whileHover={{
                y: -10,
                scale: 1.01,
              }}
              className="
                reveal-card
                rounded-[36px]
                bg-[#1a1a1a]
                border
                border-zinc-800
                p-10
                flex
                flex-col
                gap-10
                shadow-[0_0_40px_rgba(255,95,5,0.08)]
              "
            >
              <h3
                className="
                  text-[#FF5F05]
                  uppercase
                  font-black
                  tracking-[0.2em]
                "
              >
                Get In Touch
              </h3>

              {[
                {
                  label:
                    "Phone",

                  value:
                    "+1 (555) 892-APEX",
                },

                {
                  label:
                    "Email",

                  value:
                    "ELITE@APEXSTRENGTH.COM",
                },
              ].map(
                (
                  item,
                  index
                ) => (
                  <motion.div
                    whileHover={{
                      x: 10,
                    }}
                    key={index}
                    className="
                      cursor-pointer
                    "
                  >
                    <p
                      className="
                        text-zinc-400
                        uppercase
                        text-xs
                        mb-2
                        font-bold
                      "
                    >
                      {
                        item.label
                      }
                    </p>

                    <p
                      className="
                        text-xl
                        font-black
                        hover:text-[#FF5F05]
                        transition
                      "
                    >
                      {
                        item.value
                      }
                    </p>
                  </motion.div>
                )
              )}

              <motion.button
                whileHover={{
                  scale: 1.03,
                  y: -4,
                }}
                whileTap={{
                  scale: 0.97,
                }}
                className="
                  w-full
                  bg-[#FF5F05]
                  text-black
                  py-5
                  px-6
                  uppercase
                  font-black
                  rounded-2xl
                  flex
                  items-center
                  justify-between
                "
              >
                Support Inquiry
                <span>→</span>
              </motion.button>
            </motion.div>
          </div>

          {/* MAP */}
          <motion.div
            whileHover={{
              y: -10,
            }}
            className="
              reveal-card
              md:col-span-8
            "
          >
            <div
              className="
                map-wrapper
                relative
                h-[650px]
                rounded-[40px]
                bg-[#1a1a1a]
                overflow-hidden
                border
                border-zinc-800
                shadow-[0_0_40px_rgba(255,95,5,0.08)]
              "
            >
              {/* MAP */}
              <div
                className="
                  map-image
                  absolute
                  inset-0
                  grayscale-[20%]
                  opacity-60
                "
              >
                <img
                  loading="eager"
                  src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1"
                  className="
                    w-full
                    h-full
                    object-cover
                  "
                />
              </div>

              {/* OVERLAY */}
              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-black
                  via-black/60
                  to-transparent
                "
              />

              {/* PING */}
              <div
                className="
                  absolute
                  top-1/2
                  left-1/2
                  -translate-x-1/2
                  -translate-y-1/2
                "
              >
                <div
                  className="
                    absolute
                    w-12
                    h-12
                    bg-[#FF5F05]/30
                    rounded-full
                    animate-ping
                  "
                />

                <div
                  className="
                    relative
                    w-6
                    h-6
                    bg-[#FF5F05]
                    rounded-full
                    border-2
                    border-white
                  "
                />
              </div>

              {/* LOCATION */}
              <div
                className="
                  absolute
                  bottom-0
                  left-0
                  right-0
                  p-10
                "
              >
                <div
                  className="
                    flex
                    flex-col
                    lg:flex-row
                    lg:items-end
                    justify-between
                    gap-8
                  "
                >
                  <div>
                    <span
                      className="
                        bg-[#FF5F05]
                        text-black
                        px-4
                        py-2
                        text-xs
                        font-black
                        tracking-[0.2em]
                        uppercase
                        inline-block
                        mb-5
                        rounded-full
                      "
                    >
                      HQ Location
                    </span>

                    <h2
                      className="
                        text-3xl
                        md:text-6xl
                        font-black
                        uppercase
                        leading-[0.95]
                      "
                    >
                      402 Industrial
                      Blvd, Austin TX
                    </h2>
                  </div>

                  <motion.button
                    whileHover={{
                      scale: 1.04,
                      y: -4,
                    }}
                    className="
                      border-2
                      border-white
                      px-8
                      py-5
                      uppercase
                      font-black
                      rounded-2xl
                      hover:bg-white
                      hover:text-black
                      transition
                    "
                  >
                    Get Directions →
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* SOCIAL */}
        <section
          className="
            relative
            z-10
            max-w-[1440px]
            mx-auto
            px-6
            md:px-8
            mt-24
            pt-12
            border-t
            border-zinc-900
            pb-24
          "
        >
          <div
            className="
              flex
              flex-col
              lg:flex-row
              justify-between
              gap-10
              items-center
            "
          >
            {/* MEMBERS */}
            <motion.div
              whileHover={{
                y: -6,
              }}
              className="
                flex
                items-center
                gap-8
              "
            >
              <div
                className="
                  flex
                  -space-x-4
                "
              >
                {[
                  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",

                  "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
                ].map(
                  (
                    img,
                    index
                  ) => (
                    <img
                      key={index}
                      src={img}
                      className="
                        w-14
                        h-14
                        rounded-full
                        border-2
                        border-black
                        object-cover
                      "
                    />
                  )
                )}

                <div
                  className="
                    w-14
                    h-14
                    rounded-full
                    bg-zinc-800
                    border-2
                    border-black
                    flex
                    items-center
                    justify-center
                    text-xs
                    font-black
                    text-[#FF5F05]
                  "
                >
                  +500
                </div>
              </div>

              <div>
                <p
                  className="
                    font-black
                    uppercase
                  "
                >
                  Elite Members
                  Active Now
                </p>

                <p
                  className="
                    text-zinc-400
                    text-sm
                  "
                >
                  Join the 1% of
                  dedicated
                  performers.
                </p>
              </div>
            </motion.div>

            {/* SOCIALS */}
            <div
              className="
                flex
                gap-4
              "
            >
              {[
                "↗",
                "★",
                "◎",
              ].map(
                (
                  icon,
                  index
                ) => (
                  <motion.button
                    whileHover={{
                      y: -6,
                      scale: 1.08,
                    }}
                    key={index}
                    className="
                      w-14
                      h-14
                      rounded-2xl
                      border
                      border-zinc-800
                      hover:border-[#FF5F05]
                      hover:text-[#FF5F05]
                      transition
                      flex
                      items-center
                      justify-center
                      text-xl
                    "
                  >
                    {icon}
                  </motion.button>
                )
              )}
            </div>
          </div>
        </section>

      </main>
    </>
  );
};

export default Contact;