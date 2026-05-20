import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

import Navbar from "../components/Navbar";
import MembershipCard from "../components/MembershipCard";

const plans = [
  {
    tier: "Tier 01",
    title: "Basic",
    price: "49",
    description:
      "Perfect for beginners building consistency and strength.",
    features: [true, false, false],
    popular: false,
  },

  {
    tier: "Tier 02",
    title: "Pro",
    price: "99",
    description:
      "Designed for serious athletes focused on transformation.",
    features: [true, true, false],
    popular: true,
  },

  {
    tier: "Tier 03",
    title: "Elite",
    price: "249",
    description:
      "Complete coaching, recovery, and elite-level access.",
    features: [true, true, true],
    popular: false,
  },
];

const faqData = [
  {
    q: "Can I change my membership later?",
    a: "Yes, you can upgrade or downgrade your membership anytime.",
  },

  {
    q: "Is there a contract period?",
    a: "We provide flexible monthly and yearly plans.",
  },

  {
    q: "Do you offer guest passes?",
    a: "Pro and Elite memberships include guest access.",
  },

  {
    q: "Does Elite include coaching?",
    a: "Elite members receive weekly 1-on-1 coaching sessions.",
  },
];

const Memberships = () => {
  const [activeFAQ, setActiveFAQ] =
    useState(null);

  return (
    <>

      <main
        className="
          relative
          overflow-hidden
          bg-black
          text-white
          pt-20
        "
      >
        {/* BACKGROUND GLOW */}
        <div
          className="
            absolute
            top-0
            left-1/2
            -translate-x-1/2
            w-[800px]
            h-[800px]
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
            justify-center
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
                opacity-30
              "
            />

            <div
              className="
                absolute
                inset-0
                bg-gradient-to-b
                from-black/40
                via-black/60
                to-black
              "
            />
          </div>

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
              text-center
              max-w-6xl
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
              Premium Memberships
            </span>

            <h1
              className="
                mt-8
                text-5xl
                sm:text-6xl
                md:text-8xl
                font-black
                uppercase
                tracking-[-0.08em]
                leading-[0.9]
              "
            >
              Built For
              <span className="block text-[#FF5F05]">
                Serious Athletes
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
                mx-auto
              "
            >
              Premium performance memberships
              designed for strength,
              conditioning, and elite
              transformation.
            </p>
          </motion.div>
        </section>

        {/* MEMBERSHIP CARDS */}
        <section
          className="
            relative
            py-32
            px-6
          "
        >
          <div
            className="
              max-w-[1400px]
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
                Choose Your Plan
              </h2>

              <p
                className="
                  mt-6
                  text-zinc-500
                  max-w-2xl
                  mx-auto
                  text-lg
                "
              >
                Flexible memberships designed
                for every stage of your fitness
                journey.
              </p>
            </motion.div>

            <div
              className="
                grid
                grid-cols-1
                lg:grid-cols-3
                gap-10
                items-stretch
              "
            >
              {plans.map((plan, index) => (
                <motion.div
                  key={index}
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
                    amount: 0.2,
                  }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.15,
                  }}
                >
                  <MembershipCard
                    tier={plan.tier}
                    title={plan.title}
                    description={
                      plan.description
                    }
                    price={plan.price}
                    popular={plan.popular}
                    features={[
                      {
                        label:
                          "Access to Gym Floor",
                        available:
                          plan.features[0],
                      },
                      {
                        label:
                          "Unlimited Classes",
                        available:
                          plan.features[1],
                      },
                      {
                        label:
                          "1-on-1 Coaching",
                        available:
                          plan.features[2],
                      },
                    ]}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* COMPARISON SECTION */}
        <section
          className="
            py-32
            px-6
            border-y
            border-zinc-900
            bg-[#0d0d0d]
          "
        >
          <div
            className="
              max-w-[1400px]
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
                Feature Comparison
              </h2>
            </motion.div>

            <div
              className="
                rounded-[32px]
                border
                border-zinc-800
                overflow-hidden
                bg-[#111111]
              "
            >
              <div
                className="
                  grid
                  grid-cols-4
                  border-b
                  border-zinc-800
                  bg-zinc-900/40
                "
              >
                {[
                  "Features",
                  "Basic",
                  "Pro",
                  "Elite",
                ].map((item, index) => (
                  <div
                    key={index}
                    className={`
                      p-6
                      text-center
                      font-black
                      uppercase
                      tracking-wider
                      ${
                        item === "Pro"
                          ? "text-[#FF5F05]"
                          : "text-white"
                      }
                    `}
                  >
                    {item}
                  </div>
                ))}
              </div>

              {[
                "24/7 Facility Access",
                "Advanced Weight Room",
                "Group HIIT Classes",
                "Digital Training Logs",
                "Recovery Lounge",
                "1-on-1 Coaching",
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{
                    opacity: 0,
                  }}
                  whileInView={{
                    opacity: 1,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay: index * 0.08,
                  }}
                  className="
                    grid
                    grid-cols-4
                    border-b
                    border-zinc-800/50
                    hover:bg-white/[0.02]
                    transition-colors
                  "
                >
                  <div
                    className="
                      p-6
                      text-zinc-300
                    "
                  >
                    {feature}
                  </div>

                  {[1, 2, 3].map((_, i) => (
                    <div
                      key={i}
                      className="
                        p-6
                        flex
                        items-center
                        justify-center
                      "
                    >
                      <div
                        className="
                          w-10
                          h-10
                          rounded-full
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
                          "
                        >
                          done
                        </span>
                      </div>
                    </div>
                  ))}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section
          className="
            py-32
            px-6
          "
        >
          <div
            className="
              max-w-4xl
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
                Frequently Asked Questions
              </h2>
            </motion.div>

            <div className="space-y-6">
              {faqData.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{
                    opacity: 0,
                    y: 30,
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
                    rounded-[28px]
                    border
                    border-zinc-800
                    bg-[#111111]
                    overflow-hidden
                  "
                >
                  <button
                    onClick={() =>
                      setActiveFAQ(
                        activeFAQ === index
                          ? null
                          : index
                      )
                    }
                    className="
                      w-full
                      flex
                      items-center
                      justify-between
                      p-8
                      text-left
                    "
                  >
                    <h3
                      className="
                        text-lg
                        md:text-2xl
                        font-black
                      "
                    >
                      {faq.q}
                    </h3>

                    <motion.span
                      animate={{
                        rotate:
                          activeFAQ === index
                            ? 180
                            : 0,
                      }}
                      className="
                        material-symbols-outlined
                        text-[#FF5F05]
                      "
                    >
                      expand_more
                    </motion.span>
                  </button>

                  <AnimatePresence>
                    {activeFAQ === index && (
                      <motion.div
                        initial={{
                          height: 0,
                          opacity: 0,
                        }}
                        animate={{
                          height: "auto",
                          opacity: 1,
                        }}
                        exit={{
                          height: 0,
                          opacity: 0,
                        }}
                        transition={{
                          duration: 0.3,
                        }}
                      >
                        <p
                          className="
                            px-8
                            pb-8
                            text-zinc-400
                            leading-relaxed
                          "
                        >
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

    </>
  );
};

export default Memberships;