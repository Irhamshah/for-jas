import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { reasons, memories } from "./data/reasons";

export default function App() {
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);

  const progress = ((current + 1) / reasons.length) * 100;

  const nextReason = () => {
    setCurrent((prev) => prev + 1);
  };

  const unlockedMemory = memories.find(
    (memory) => memory.unlockAt === current + 1
  );

  if (!started) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50 flex items-center justify-center p-6">
        <div className="max-w-2xl text-center">

          <img
            src="/photos/photo-3.jpg"
            alt="Cover"
            className="w-72 h-72 object-cover rounded-3xl mx-auto shadow-2xl"
          />

          <p className="mt-8 text-sm tracking-[0.3em] text-rose-400 uppercase">
            A small thing for you
          </p>

          <h1 className="text-gray-800 mt-4 text-5xl md:text-6xl font-bold">
            For You 
          </h1>

          <p className="mt-6 text-lg md:text-xl text-gray-600 leading-relaxed">
            You're so dramatic, but I love that about you. I made this to show you how much I appreciate you and all the little things you do that make me happy.
          </p>

          <button
            onClick={() => setStarted(true)}
            className="mt-10 px-8 py-4 bg-rose-500 hover:bg-rose-600 text-white rounded-full text-lg shadow-lg transition"
          >
            Open
          </button>

        </div>
      </div>
    );
  }

  if (current >= reasons.length) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50 flex items-center justify-center p-6">
        <div className="max-w-2xl text-center">

          <img
            src="/photos/photo-5.jpg"
            alt="Us"
            className="w-80 h-80 object-cover rounded-3xl mx-auto shadow-2xl"
          />

          <h1 className="mt-8 text-4xl font-bold text-gray-800">
            That’s not everything
          </h1>

          <p className="mt-6 text-lg text-gray-600 leading-relaxed">
            I could probably keep going forever,
            but I think you already know what this is.
          </p>

          <p className="mt-4 text-lg text-gray-600 leading-relaxed">
            You mean a lot to me. More than I show sometimes.
          </p>

          <p className="mt-8 text-2xl font-semibold text-gray-800">
            I just really love you.
          </p>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50 flex flex-col items-center justify-center p-6">

      {/* Progress */}
      <div className="w-full max-w-xl mb-8">
        <div className="flex justify-between text-xs text-gray-500 mb-2">
          <span>little reasons</span>
          <span>{Math.round(progress)}%</span>
        </div>

        <div className="h-2 bg-white/70 rounded-full overflow-hidden shadow-sm">
          <div
            className="h-full bg-gradient-to-r from-rose-400 to-pink-500 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -25 }}
          transition={{ duration: 0.35 }}
          className="
            bg-white/70
            backdrop-blur-xl
            border border-white/40
            rounded-[32px]
            shadow-2xl
            p-10
            max-w-xl
            text-center
          "
        >
          <p className="text-sm tracking-[0.25em] text-rose-400 uppercase">
            Reason {String(current + 1).padStart(2, "0")}
          </p>

          <p className="mt-6 text-2xl text-gray-800 leading-relaxed font-medium">
            {reasons[current].text || reasons[current]}
          </p>

          <p className="mt-6 text-sm text-gray-400 italic">
            one of the many reasons
          </p>
        </motion.div>
      </AnimatePresence>

      {/* Memory */}
      <AnimatePresence>
        {unlockedMemory && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8 bg-white rounded-[28px] overflow-hidden shadow-xl max-w-xl"
          >
            <img
              src={unlockedMemory.image}
              alt={unlockedMemory.title}
              className="w-full h-64 object-cover"
            />

            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800">
                {unlockedMemory.title}
              </h3>

              <p className="mt-2 text-gray-600">
                {unlockedMemory.text}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Button */}
      <button
        onClick={nextReason}
        className="
          mt-10
          px-8
          py-4
          bg-rose-500
          hover:bg-rose-600
          text-white
          rounded-full
          shadow-lg
          transition
        "
      >
        continue →
      </button>

    </div>
  );
}