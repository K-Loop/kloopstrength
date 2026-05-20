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

const Blog = () => {
  const sectionRef =
    useRef(null);

  /* =========================
     FRAMER PARALLAX
  ========================= */

  const {
    scrollYProgress,
  } = useScroll();

  const heroY =
    useTransform(
      scrollYProgress,
      [0, 1],
      [0, 250]
    );

  const glowY =
    useTransform(
      scrollYProgress,
      [0, 1],
      [0, 180]
    );

  /* =========================
     GSAP SCROLL EFFECTS
  ========================= */

  useEffect(() => {
    const ctx = gsap.context(() => {

      /* HERO PARALLAX */
      gsap.to(".hero-image", {
        yPercent: 15,

        ease: "none",

        scrollTrigger: {
          trigger:
            ".hero-section",

          start:
            "top top",

          end:
            "bottom top",

          scrub: 1.2,
        },
      });

      /* HERO CONTENT */
      gsap.fromTo(
        ".hero-content",

        {
          y: 100,
          opacity: 0,
        },

        {
          y: 0,
          opacity: 1,

          duration: 1.4,

          ease:
            "power4.out",
        }
      );

      /* REVEAL CARDS */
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
                scale: 0.95,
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

                  end:
                    "bottom 60%",

                  scrub: 1,

                  toggleActions:
                    "play none none reverse",
                },

                delay:
                  index * 0.05,
              }
            );
          }
        );

      /* CATEGORY NAV */
      gsap.fromTo(
        ".category-nav",

        {
          y: -50,
          opacity: 0,
        },

        {
          y: 0,
          opacity: 1,

          duration: 1,

          ease:
            "power3.out",

          scrollTrigger: {
            trigger:
              ".category-nav",

            start:
              "top 95%",
          },
        }
      );

      /* NEWSLETTER */
      gsap.fromTo(
        ".newsletter-section",

        {
          y: 150,
          opacity: 0,
        },

        {
          y: 0,
          opacity: 1,

          duration: 1.5,

          ease:
            "power4.out",

          scrollTrigger: {
            trigger:
              ".newsletter-section",

            start:
              "top 80%",
          },
        }
      );

      /* IMAGE PARALLAX */
      gsap.utils
        .toArray(
          ".parallax-image"
        )
        .forEach((img) => {
          gsap.to(img, {
            yPercent: 12,

            ease: "none",

            scrollTrigger: {
              trigger:
                img,

              start:
                "top bottom",

              end:
                "bottom top",

              scrub: 1.5,
            },
          });
        });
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
  overflow-x-hidden
  bg-black
  text-white
  pt-20
  touch-pan-y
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

        {/* HERO */}
        <section
          className="
            hero-section
            relative
            min-h-[90vh]
            flex
            items-end
            overflow-hidden
            border-b
            border-zinc-900
          "
        >
          {/* IMAGE */}
          <motion.div
            style={{
              y: heroY,
            }}
            className="
              hero-image
              absolute
              inset-0
            "
          >
            <img
              loading="eager"
              src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop"
              className="
                w-full
                h-full
                object-cover
                parallax-image
                grayscale-[20%]
                brightness-75
                opacity-70
              "
            />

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

            {/* GLOW */}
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
          </motion.div>

          {/* CONTENT */}
          <motion.div
            initial={false}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1,
            }}
            className="
              hero-content
              relative
              z-10
              max-w-[1440px]
              mx-auto
              px-6
              md:px-8
              pb-20
              w-full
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
                delay: 0.2,
              }}
              className="
                text-[#FF5F05]
                uppercase
                tracking-[0.3em]
                font-bold
                block
                mb-5
                text-sm
              "
            >
              Resources & Expertise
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
              The Apex
              <span className="block text-[#FF5F05] italic">
                Strength
              </span>
              Knowledge Hub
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
                delay: 0.3,
              }}
              className="
                text-zinc-200
                text-lg
                md:text-xl
                mt-8
                max-w-2xl
                leading-relaxed
              "
            >
              Fuel your performance
              with science-backed
              insights, elite
              methodologies, and
              recovery systems.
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
                "Nutrition",
                "Recovery",
                "Strength",
                "Performance",
              ].map(
                (
                  item,
                  index
                ) => (
                  <motion.div
                    key={index}
                    initial={{
                      opacity: 0,
                      y: 20,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      delay:
                        0.4 +
                        index *
                          0.1,
                    }}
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
          </motion.div>
        </section>

        {/* CATEGORY NAV */}
        <section
          className="
            category-nav
            sticky
            top-20
            z-40
            bg-[#151515]/80
            backdrop-blur-xl
            border-b
            border-zinc-900
          "
        >
          <div
            className="
              max-w-[1440px]
              mx-auto
              px-6
              md:px-8
              flex
              gap-12
              overflow-x-auto
              py-6
            "
          >
            {[
              "All Articles",
              "Nutrition",
              "Workout Tips",
              "Recovery",
            ].map(
              (
                item,
                index
              ) => (
                <motion.button
                  whileHover={{
                    y: -3,
                  }}
                  key={index}
                  className={`
                    uppercase
                    font-bold
                    whitespace-nowrap
                    transition
                    tracking-[0.15em]
                    ${
                      index === 0
                        ? "text-[#FF5F05] border-b-2 border-[#FF5F05]"
                        : "text-zinc-400 hover:text-white"
                    }
                  `}
                >
                  {item}
                </motion.button>
              )
            )}
          </div>
        </section>

        {/* BLOG GRID */}
        <section
          className="
            max-w-[1440px]
            mx-auto
            px-6
            md:px-8
            py-24
          "
        >
          <div
            className="
              grid
              grid-cols-1
              md:grid-cols-12
              gap-8
            "
          >
            {[1, 2, 3, 4].map(
              (item, index) => (
                <motion.div
                  key={index}
                  whileHover={{
                    y: -14,
                    scale: 1.015,
                  }}
                  className={`
                    reveal-card
                    ${
                      index === 0
                        ? "md:col-span-8"
                        : "md:col-span-4"
                    }
                    group
                    cursor-pointer
                    will-change-transform
                  `}
                >
                  <div
                    className="
                      relative
                      overflow-hidden
                      rounded-[36px]
                      border
                      border-zinc-800
                      mb-6
                      hover:shadow-[0_0_40px_rgba(255,95,5,0.12)]
                      transition-all
                      duration-500
                      aspect-[4/3]
                    "
                  >
                    <img
                      loading="eager"
                      src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd"
                      className="
                        w-full
                        h-full
                        object-cover
                        parallax-image
                        group-hover:scale-105
                        transition
                        duration-700
                      "
                    />

                    <div
                      className="
                        absolute
                        inset-0
                        bg-gradient-to-t
                        from-black/80
                        to-transparent
                      "
                    />
                  </div>

                  <div className="space-y-4">
                    <span
                      className="
                        uppercase
                        text-zinc-300
                        font-bold
                        text-sm
                        tracking-[0.2em]
                      "
                    >
                      Performance
                    </span>

                    <h3
                      className="
                        text-3xl
                        md:text-4xl
                        font-black
                        hover:text-[#FF5F05]
                        transition
                      "
                    >
                      Elite Recovery
                      Systems
                    </h3>

                    <p
                      className="
                        text-zinc-200
                        leading-relaxed
                      "
                    >
                      Discover how
                      elite athletes
                      optimize recovery,
                      nutrition, and
                      performance for
                      maximum results.
                    </p>
                  </div>
                </motion.div>
              )
            )}
          </div>
        </section>

        {/* NEWSLETTER */}
        <section
          className="
            newsletter-section
            relative
            overflow-hidden
            bg-[#FF5F05]
            py-24
          "
        >
          <div
            className="
              absolute
              top-0
              right-0
              w-[500px]
              h-[500px]
              bg-white/20
              blur-[120px]
              rounded-full
            "
          />

          <div
            className="
              relative
              z-10
              max-w-[1440px]
              mx-auto
              px-6
              md:px-8
              grid
              md:grid-cols-2
              gap-16
              items-center
            "
          >
            <motion.div
              initial={{
                opacity: 0,
                y: 80,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
            >
              <h2
                className="
                  text-5xl
                  md:text-7xl
                  font-black
                  uppercase
                  text-black
                  leading-[0.9]
                "
              >
                Join The
                Elite List
              </h2>

              <p
                className="
                  mt-6
                  text-black/80
                  text-lg
                  leading-relaxed
                "
              >
                Get exclusive
                training systems,
                nutrition guides,
                and performance
                insights delivered
                directly to your
                inbox.
              </p>
            </motion.div>

            <motion.form
              initial={{
                opacity: 0,
                y: 80,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              className="
                flex
                flex-col
                gap-6
              "
            >
              <input
                type="email"
                placeholder="Your Email Address"
                className="
                  bg-black/10
                  border-b-2
                  border-black
                  px-6
                  py-6
                  text-black
                  placeholder:text-black/60
                  outline-none
                  uppercase
                "
              />

              <motion.button
                whileHover={{
                  scale: 1.03,
                  y: -4,
                }}
                whileTap={{
                  scale: 0.97,
                }}
                className="
                  bg-black
                  text-white
                  px-10
                  py-6
                  uppercase
                  font-black
                  self-start
                  rounded-2xl
                "
              >
                Subscribe Now
              </motion.button>
            </motion.form>
          </div>
        </section>

      </main>
    </>
  );
};

export default Blog;