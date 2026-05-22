import { motion } from "framer-motion";

const MembershipCard = ({
  tier,
  title,
  description,
  price,
  features,
  popular = false,
}) => {
  return (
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
        amount: 0.2,
      }}
      transition={{
        duration: 0.7,
        ease: "easeOut",
      }}
      className={`
        relative
        overflow-hidden
        rounded-[32px]
        bg-[#111111]
        border
        p-6
        sm:p-8
        lg:p-10
        flex
        flex-col
        justify-between
        min-h-[760px]
        transition-all
        duration-500
        transform-gpu
        will-change-transform
        hover:border-[#FF5F05]
        hover:-translate-y-2
        ${
          popular
            ? "border-[#FF5F05]"
            : "border-zinc-800"
        }
      `}
    >
      {/* TOP LIGHT */}
      <div
        className="
          absolute
          top-0
          left-0
          w-full
          h-[2px]
          bg-gradient-to-r
          from-transparent
          via-[#FF5F05]
          to-transparent
        "
      />

      {/* POPULAR BADGE */}
      {popular && (
        <div
          className="
            absolute
            top-6
            right-6
            bg-[#FF5F05]
            text-black
            px-4
            py-2
            rounded-full
            text-xs
            sm:text-sm
            uppercase
            tracking-[0.2em]
            font-black
          "
        >
          Popular
        </div>
      )}

      <div>
        {/* PLAN */}
        <div
          className={`
            inline-flex
            items-center
            gap-2
            rounded-full
            px-4
            py-2
            text-xs
            sm:text-sm
            uppercase
            tracking-[0.2em]
            font-bold
            ${
              popular
                ? "bg-[#FF5F05]/10 text-[#FF5F05]"
                : "bg-zinc-900 text-zinc-400"
            }
          `}
        >
          {tier}
        </div>

        {/* TITLE */}
        <h3
          className="
            mt-8
            text-4xl
            sm:text-5xl
            font-black
            tracking-[-0.05em]
            leading-none
            uppercase
            text-white
          "
        >
          {title}
        </h3>

        {/* DESCRIPTION */}
        <p
          className="
            mt-6
            text-zinc-400
            leading-relaxed
            text-sm
            sm:text-base
            max-w-[90%]
          "
        >
          {description}
        </p>

        {/* PRICE BOX */}
        <div
          className="
            mt-10
            rounded-3xl
            border
            border-zinc-800
            bg-zinc-900/50
            p-6
            flex
            items-end
            gap-2
          "
        >
          <span
            className="
              text-5xl
              sm:text-6xl
              lg:text-7xl
              font-black
              tracking-[-0.06em]
              text-white
            "
          >
            ${price}
          </span>

          <span
            className="
              mb-2
              uppercase
              text-xs
              sm:text-sm
              tracking-[0.2em]
              text-zinc-500
            "
          >
            / month
          </span>
        </div>

        {/* FEATURES */}
        <div className="mt-10">
          <h4
            className="
              uppercase
              text-xs
              tracking-[0.25em]
              text-zinc-500
              mb-6
              font-bold
            "
          >
            Includes
          </h4>

          <ul className="space-y-4">
            {features.map(
              (feature, index) => (
                <motion.li
                  key={index}
                  initial={{
                    opacity: 0,
                    x: -20,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay: index * 0.08,
                  }}
                  className={`
                    flex
                    items-center
                    gap-4
                    rounded-2xl
                    px-4
                    py-4
                    border
                    ${
                      feature.available
                        ? `
                          border-zinc-800
                          bg-zinc-900/50
                        `
                        : `
                          border-zinc-900
                          bg-zinc-950
                          opacity-40
                        `
                    }
                  `}
                >
                  {/* ICON */}
                  <div
                    className={`
                      w-10
                      h-10
                      rounded-full
                      flex
                      items-center
                      justify-center
                      flex-shrink-0
                      ${
                        feature.available
                          ? "bg-[#FF5F05] text-black"
                          : "bg-zinc-800 text-zinc-500"
                      }
                    `}
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      {feature.available
                        ? "check"
                        : "close"}
                    </span>
                  </div>

                  {/* LABEL */}
                  <span
                    className="
                      text-sm
                      sm:text-base
                      text-zinc-200
                      font-medium
                    "
                  >
                    {feature.label}
                  </span>
                </motion.li>
              )
            )}
          </ul>
        </div>
      </div>

      {/* BUTTON */}
      <motion.button
        whileHover={{
          scale: 1.02,
        }}
        whileTap={{
          scale: 0.98,
        }}
        className={`
          mt-12
          rounded-2xl
          py-5
          uppercase
          font-black
          tracking-[0.25em]
          text-sm
          transition-all
          duration-300
          ${
            popular
              ? `
                bg-[#FF5F05]
                text-black
                hover:opacity-90
              `
              : `
                bg-white
                text-black
                hover:bg-zinc-200
              `
          }
        `}
      >
        Select Plan
      </motion.button>
    </motion.div>
  );
};

export default MembershipCard;
