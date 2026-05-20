import {
  motion,
} from "framer-motion";

import {
  useState,
} from "react";

import {
  Link,
} from "react-router-dom";


const Runner = () => {
  return (
    <group>
      {/* BODY */}
      <mesh position={[0, 0.8, 0]}>
        <capsuleGeometry args={[0.35, 1.2, 8, 16]} />
        <meshStandardMaterial
          color="#111111"
          metalness={0.5}
          roughness={0.3}
        />
      </mesh>

      {/* HEAD */}
      <mesh position={[0, 2, 0]}>
        <sphereGeometry args={[0.28, 32, 32]} />
        <meshStandardMaterial
          color="#FF5F05"
          metalness={0.4}
        />
      </mesh>

      {/* LEFT LEG */}
      <mesh
        position={[-0.22, -0.5, 0]}
        rotation={[0.7, 0, 0]}
      >
        <capsuleGeometry args={[0.12, 1, 8, 16]} />
        <meshStandardMaterial color="#222" />
      </mesh>

      {/* RIGHT LEG */}
      <mesh
        position={[0.22, -0.5, 0]}
        rotation={[-0.7, 0, 0]}
      >
        <capsuleGeometry args={[0.12, 1, 8, 16]} />
        <meshStandardMaterial color="#222" />
      </mesh>

      {/* LEFT ARM */}
      <mesh
        position={[-0.55, 0.9, 0]}
        rotation={[-0.9, 0, 0]}
      >
        <capsuleGeometry args={[0.09, 0.8, 8, 16]} />
        <meshStandardMaterial color="#FF5F05" />
      </mesh>

      {/* RIGHT ARM */}
      <mesh
        position={[0.55, 0.9, 0]}
        rotation={[0.9, 0, 0]}
      >
        <capsuleGeometry args={[0.09, 0.8, 8, 16]} />
        <meshStandardMaterial color="#FF5F05" />
      </mesh>

      {/* TREADMILL BASE */}
      <mesh position={[0, -1.4, 0]}>
        <boxGeometry args={[3.6, 0.25, 1.5]} />
        <meshStandardMaterial
          color="#111"
          metalness={1}
        />
      </mesh>

      {/* TREADMILL STAND */}
      <mesh position={[1.2, -0.2, 0]}>
        <boxGeometry args={[0.12, 2.2, 0.12]} />
        <meshStandardMaterial color="#333" />
      </mesh>

      {/* DISPLAY */}
      <mesh position={[1.2, 1, 0]}>
        <boxGeometry args={[0.7, 0.4, 0.1]} />
        <meshStandardMaterial
          color="#FF5F05"
          emissive="#FF5F05"
          emissiveIntensity={1}
        />
      </mesh>
    </group>
  );
};

const Gym3D = () => {
  return (
    <Canvas
      camera={{
        position: [0, 1, 6],
        fov: 45,
      }}
    >
      <ambientLight intensity={1.5} />

      <directionalLight
        position={[5, 5, 5]}
        intensity={2}
      />

      <spotLight
        position={[0, 5, 5]}
        intensity={2}
        color="#FF5F05"
      />

      <Environment preset="city" />

      <Float
        speed={2}
        rotationIntensity={0.2}
        floatIntensity={0.5}
      >
        <Runner />
      </Float>

      <OrbitControls
        autoRotate
        autoRotateSpeed={1.5}
        enableZoom={false}
      />
    </Canvas>
  );
};

const Footer = () => {
  const [
    gifKey,
    setGifKey,
  ] = useState(0);

  const reloadGif = () => {
    setGifKey(
      (prev) => prev + 1
    );
  };

  return (
    <footer
      className="
        relative
        overflow-hidden
        bg-[#050505]
        border-t
        border-zinc-900
        mt-24
      "
    >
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

      {/* GLOW */}
      <div
        className="
          absolute
          top-0
          right-0
          w-[500px]
          h-[500px]
          bg-[#FF5F05]/10
          blur-[120px]
          rounded-full
        "
      />

      {/* MAIN */}
      <div
        className="
          relative
          z-10
          max-w-[1440px]
          mx-auto
          px-6
          md:px-8
          py-20
          grid
          grid-cols-1
          lg:grid-cols-12
          gap-16
        "
      >
        {/* LEFT */}
        <div
          className="
            lg:col-span-4
          "
        >
          <motion.h2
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
            className="
              text-4xl
              md:text-5xl
              font-black
              italic
              uppercase
              text-white
              tracking-[-0.06em]
              leading-[0.9]
            "
          >
            K-Loop
            <span className="block text-[#FF5F05]">
              Strength
            </span>
          </motion.h2>

          <motion.p
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.1,
            }}
            viewport={{
              once: true,
            }}
            className="
              text-zinc-400
              mt-8
              max-w-md
              text-lg
              leading-relaxed
            "
          >
            Elite coaching
            meets uncompromising
            performance.
            Built for athletes
            who refuse to
            settle for average.
          </motion.p>

          {/* SOCIALS */}
          <div
            className="
              flex
              gap-4
              mt-10
            "
          >
            {[
              "◎",
              "↗",
              "★",
            ].map(
              (
                icon,
                index
              ) => (
                <motion.button
                  key={index}
                  whileHover={{
                    y: -6,
                    scale: 1.08,
                  }}
                  whileTap={{
                    scale: 0.96,
                  }}
                  className="
                    w-14
                    h-14
                    rounded-2xl
                    border
                    border-zinc-800
                    hover:border-[#FF5F05]
                    hover:text-[#FF5F05]
                    transition-all
                    duration-300
                    flex
                    items-center
                    justify-center
                    text-xl
                    backdrop-blur-md
                    bg-white/[0.02]
                  "
                >
                  {icon}
                </motion.button>
              )
            )}
          </div>
        </div>

        {/* CENTER */}
        <div
          className="
            lg:col-span-4
            grid
            grid-cols-2
            gap-10
          "
        >
          {/* NAV */}
          <motion.div
            initial={{
              opacity: 0,
              y: 50,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
          >
            <h3
              className="
                uppercase
                text-white
                font-black
                tracking-[0.2em]
                mb-8
                text-sm
              "
            >
              Navigation
            </h3>

            <div
              className="
                flex
                flex-col
                gap-5
              "
            >
              {[
                {
                  name:
                    "Home",

                  link: "/",
                },

                {
                  name:
                    "Classes",

                  link:
                    "/classes",
                },

                {
                  name:
                    "Training",

                  link:
                    "/training",
                },

                {
                  name:
                    "Blog",

                  link:
                    "/blog",
                },
              ].map(
                (
                  item,
                  index
                ) => (
                  <motion.div
                    key={index}
                    whileHover={{
                      x: 10,
                    }}
                  >
                    <Link
                      to={
                        item.link
                      }
                      className="
                        text-zinc-400
                        hover:text-[#FF5F05]
                        transition-all
                        uppercase
                        tracking-[0.15em]
                        font-bold
                        text-sm
                      "
                    >
                      {
                        item.name
                      }
                    </Link>
                  </motion.div>
                )
              )}
            </div>
          </motion.div>

          {/* SUPPORT */}
          <motion.div
            initial={{
              opacity: 0,
              y: 50,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.1,
            }}
            viewport={{
              once: true,
            }}
          >
            <h3
              className="
                uppercase
                text-white
                font-black
                tracking-[0.2em]
                mb-8
                text-sm
              "
            >
              Support
            </h3>

            <div
              className="
                flex
                flex-col
                gap-5
              "
            >
              {[
                {
                  name:
                    "Contact",

                  link:
                    "/contact",
                },

                {
                  name:
                    "Memberships",

                  link:
                    "/memberships",
                },

                {
                  name:
                    "FAQ",

                  link:
                    "/faq",
                },

                {
                  name:
                    "Support",

                  link:
                    "/support",
                },
              ].map(
                (
                  item,
                  index
                ) => (
                  <motion.div
                    key={index}
                    whileHover={{
                      x: 10,
                    }}
                  >
                    <Link
                      to={
                        item.link
                      }
                      className="
                        text-zinc-400
                        hover:text-[#FF5F05]
                        transition-all
                        uppercase
                        tracking-[0.15em]
                        font-bold
                        text-sm
                      "
                    >
                      {
                        item.name
                      }
                    </Link>
                  </motion.div>
                )
              )}
            </div>
          </motion.div>
        </div>

{/* RIGHT IMAGE */}
<motion.div
  initial={{
    opacity: 0,
    scale: 0.9,
  }}
  whileInView={{
    opacity: 1,
    scale: 1,
  }}
  transition={{
    duration: 1,
  }}
  viewport={{
    once: true,
  }}
  className="
    lg:col-span-4
    flex
    items-center
    justify-center
  "
>
  <motion.div
    whileHover={{
      scale: 1.03,
      rotate: -1,
    }}
    className="
      relative
      w-full
      max-w-[420px]
      aspect-square
      rounded-[40px]
      overflow-hidden
      border
      border-zinc-800
      bg-[#111111]
      shadow-[0_0_40px_rgba(255,95,5,0.12)]
      cursor-pointer
    "
  >
    {/* IMAGE */}
    <img
      src="https://images.unsplash.com/photo-1605296867304-46d5465a13f1?q=80&w=1400&auto=format&fit=crop"
      alt="Runner"
      className="
        w-full
        h-full
        object-cover
        scale-110
        hover:scale-125
        transition-transform
        duration-[2000ms]
      "
    />

    {/* DARK OVERLAY */}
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

    {/* ORANGE GLOW */}
    <div
      className="
        absolute
        inset-0
        bg-gradient-to-br
        from-[#FF5F05]/20
        via-transparent
        to-transparent
      "
    />

    {/* CONTENT */}
    <div
      className="
        absolute
        bottom-0
        left-0
        right-0
        p-8
      "
    >
      <p
        className="
          text-[#FF5F05]
          uppercase
          tracking-[0.25em]
          text-xs
          font-black
          mb-3
        "
      >
        Elite Motion
      </p>

      <h3
        className="
          text-3xl
          font-black
          uppercase
          leading-[0.95]
          text-white
        "
      >
        Push Beyond
        Limits
      </h3>
    </div>
  </motion.div>
</motion.div>
      </div>

      {/* BOTTOM */}
      <div
        className="
          relative
          z-10
          border-t
          border-zinc-900
        "
      >
        <div
          className="
            max-w-[1440px]
            mx-auto
            px-6
            md:px-8
            py-8
            flex
            flex-col
            md:flex-row
            justify-between
            gap-6
            items-center
          "
        >
          <p
            className="
              text-zinc-500
              uppercase
              tracking-[0.2em]
              text-xs
              font-bold
            "
          >
            © 2026 K-Loop
            Strength.
            Built For The Elite.
          </p>

          <motion.div
            animate={{
              x: [
                0,
                10,
                0,
              ],
            }}
            transition={{
              repeat:
                Infinity,

              duration: 4,
            }}
            className="
              text-[#FF5F05]
              uppercase
              tracking-[0.3em]
              text-xs
              font-black
            "
          >
            Never Settle →
          </motion.div>
        </div>
      </div>

      {/* HUGE TEXT */}
      <div
        className="
          absolute
          bottom-0
          left-0
          right-0
          pointer-events-none
          opacity-[0.03]
          select-none
          overflow-hidden
        "
      >
        <div
          className="
            text-[140px]
            font-black
            italic
            whitespace-nowrap
            uppercase
            tracking-[-0.08em]
            leading-none
          "
        >
          K-LOOP STRENGTH
          K-LOOP STRENGTH
        </div>
      </div>
    </footer>
  );
};

export default Footer;