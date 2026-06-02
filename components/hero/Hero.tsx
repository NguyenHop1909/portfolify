"use client";

import { motion } from "framer-motion";
import ChatDemo from "./ChatDemo";
import Container from "../ui/Container";

export default function Hero() {
  const scrollToTemplates = () => {
    const section = document.getElementById("templates");

    if (!section) return;

    window.scrollTo({
      top: section.offsetTop - 100,
      behavior: "smooth",
    });
  };

  const scrollToDemo = () => {
    const demo = document.getElementById("demo");

    if (!demo) return;

    window.scrollTo({
      top: demo.offsetTop - 100,
      behavior: "smooth",
    });
  };

  return (
    <section className="grid-bg overflow-hidden">
      <Container>
        <div
          className="
          relative
          flex
          min-h-[850px]
          flex-col
          items-center
          justify-center
          text-center
          "
        >
          {/* Glow */}
          <div
            className="
            absolute
            top-32
            h-[500px]
            w-[500px]
            rounded-full
            bg-red-500/10
            blur-[120px]
            "
          />

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="
            relative
            mb-8
            rounded-full
            border
            bg-white
            px-5
            py-2
            shadow-sm
            "
          >
            🚀 Introducing Portfolio 3.0
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="
            relative
            max-w-6xl
            text-6xl
            font-bold
            leading-tight
            tracking-tight
            md:text-8xl
            "
          >
            Turn Ideas Into
            <br />
            <span
              className="
              bg-gradient-to-r
              from-red-500
              to-orange-400
              bg-clip-text
              text-transparent
              "
            >
              Beautiful Portfolios
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 0.8,
              delay: 0.2,
            }}
            className="
            mt-6
            max-w-2xl
            text-lg
            text-gray-500
            "
          >
            Build beautiful portfolio websites with templates, animations and
            one-click deployment.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 0.8,
              delay: 0.3,
            }}
            className="mt-10 flex gap-4"
          >
            <button
              onClick={scrollToDemo}
              className="
              rounded-xl
              border
              bg-white
              px-6
              py-4
              transition-all
              duration-300
              hover:-translate-y-1
              hover:shadow-lg
              "
            >
              Watch Demo
            </button>

            <button
              onClick={scrollToTemplates}
              className="
              rounded-xl
              bg-gradient-to-r
              from-red-500
              via-orange-500
              to-orange-400
              px-6
              py-4
              text-white
              shadow-lg
              shadow-red-500/20
              transition-all
              duration-300
              hover:-translate-y-1
              hover:scale-105
              hover:shadow-2xl
              hover:shadow-red-500/30
              "
            >
              Explore Templates →
            </button>
          </motion.div>

          {/* Demo */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.5,
            }}
            className="w-full"
          >
            <ChatDemo />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
