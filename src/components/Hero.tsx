import React from "react";
import { motion } from "motion/react";
import imgImage from "figma:asset/caf7790b77b3605479198f9057773233d7067e24.png";
import imgObyImage from "figma:asset/9be71cfbabb98a73542a10f15d0e8a02cbba4cc8.png";
import imgLayer11 from "figma:asset/859a15c4f66384b7357b0160e3a544c11dd99b93.png";
import imgLayer21 from "figma:asset/adf2df31edb93441f35cf91f733ab1e55d3eeccf.png";
import { svgPaths } from "../utils/svgPaths";
import happyBirthdaySvg from "../imports/svg-ugvxs6ssqg";

function Cake() {
  return (
    <motion.div
      className="relative w-[76px] md:w-[128px] h-[92px] md:h-[154px] z-30 cursor-grab active:cursor-grabbing pointer-events-auto"
      initial={{ y: -50, opacity: 0, rotate: -10 }}
      animate={{ 
        y: [0, -8, 0], 
        opacity: 1, 
        rotate: 0 
      }}
      transition={{
        y: {
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        },
        opacity: {
          duration: 0.8,
          delay: 0.3
        },
        rotate: {
          duration: 0.8,
          delay: 0.3,
          ease: [0.34, 1.56, 0.64, 1]
        }
      }}
      drag
      dragConstraints={{ left: -200, right: 200, top: -100, bottom: 300 }}
      dragElastic={0.1}
      dragTransition={{ bounceStiffness: 300, bounceDamping: 20 }}
      whileHover={{ scale: 1.05 }}
      whileDrag={{ scale: 1.1, zIndex: 100 }}
    >
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        <img
          alt=""
          className="absolute inset-0 object-cover w-full h-full"
          src={imgLayer11}
        />
      </div>
      <div className="absolute top-[5%] left-[5%] w-[90%] h-[90%] pointer-events-none">
        <img
          alt=""
          className="absolute inset-0 object-cover w-full h-full"
          src={imgLayer21}
        />
      </div>
    </motion.div>
  );
}

function FloatingImage() {
  return (
    <motion.div
      className="bg-white flex items-center p-[8px] relative rounded-[32px] shadow-[0px_0px_40px_0px_rgba(0,0,0,0.1)] w-[105px] md:w-[150px] h-[101px] md:h-[144px] rotate-[-21.95deg] cursor-grab active:cursor-grabbing pointer-events-auto"
      initial={{ x: -100, opacity: 0, rotate: -50 }}
      animate={{ 
        x: 0, 
        opacity: 1, 
        rotate: [-21.95, -18, -21.95] 
      }}
      transition={{
        x: {
          duration: 1,
          delay: 0.2,
          ease: [0.34, 1.56, 0.64, 1]
        },
        opacity: {
          duration: 1,
          delay: 0.2,
          ease: [0.34, 1.56, 0.64, 1]
        },
        rotate: {
          duration: 2.5,
          repeat: Infinity,
          ease: "easeInOut",
          repeatDelay: 0
        }
      }}
      drag
      dragConstraints={{ left: -150, right: 250, top: -80, bottom: 300 }}
      dragElastic={0.1}
      dragTransition={{ bounceStiffness: 300, bounceDamping: 20 }}
      whileHover={{ scale: 1.05, rotate: -15 }}
      whileDrag={{ scale: 1.1, zIndex: 100 }}
    >
      <div className="flex-1 h-full relative rounded-[24px] overflow-hidden pointer-events-none">
        <img
          alt=""
          className="absolute inset-0 object-cover w-full h-full"
          src={imgImage}
        />
      </div>
    </motion.div>
  );
}

function HappyBirthdayText() {
  return (
    <motion.div
      className="relative w-[128px] md:w-[183px] h-[79px] md:h-[113px] cursor-grab active:cursor-grabbing pointer-events-auto"
      initial={{ x: 100, opacity: 0, rotate: 10 }}
      animate={{ 
        x: 0, 
        opacity: 1, 
        rotate: [0, 3, 0] 
      }}
      transition={{
        x: {
          duration: 1,
          delay: 0.4,
          ease: [0.34, 1.56, 0.64, 1]
        },
        opacity: {
          duration: 1,
          delay: 0.4,
          ease: [0.34, 1.56, 0.64, 1]
        },
        rotate: {
          duration: 2.8,
          repeat: Infinity,
          ease: "easeInOut",
          repeatDelay: 0
        }
      }}
      drag
      dragConstraints={{ left: -250, right: 150, top: -100, bottom: 300 }}
      dragElastic={0.1}
      dragTransition={{ bounceStiffness: 300, bounceDamping: 20 }}
      whileHover={{ scale: 1.05 }}
      whileDrag={{ scale: 1.1, zIndex: 100 }}
    >
      <svg
        className="block size-full pointer-events-none"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 203.168 132.886"
      >
        <g>
          <mask
            fill="black"
            height="133"
            id="path-1-outside-1_98_91"
            maskUnits="userSpaceOnUse"
            width="204"
            x="-0.000444412"
            y="-0.00389481"
          >
            <rect
              fill="white"
              height="133"
              width="204"
              x="-0.000444412"
              y="-0.00389481"
            />
            <path d={happyBirthdaySvg.p11585500} />
          </mask>
          <path
            d={happyBirthdaySvg.p11585500}
            mask="url(#path-1-outside-1_98_91)"
            stroke="white"
            strokeWidth="20"
          />
        </g>
      </svg>
    </motion.div>
  );
}

function Pen() {
  return (
    <div className="relative shrink-0 size-[20px]">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g id="pen-01">
          <path
            d={svgPaths.p2dc21330}
            stroke="white"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.25"
          />
          <path
            d="M11.25 5.41667L14.5833 8.75"
            stroke="white"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.25"
          />
        </g>
      </svg>
    </div>
  );
}

interface HeroProps {
  onWriteMessage: () => void;
  onToggleMusic: () => void;
  isMusicPlaying: boolean;
}

export function Hero({ onWriteMessage, onToggleMusic, isMusicPlaying }: HeroProps) {
  return (
    <div className="relative w-full h-full flex flex-col items-center md:block">
      {/* Background Image is handled in App wrapper or here if specifically needed only for Left */}

      {/* Hero Image - The Cutout */}
      <motion.div
        className="absolute inset-0 w-full h-full z-0 pointer-events-none"
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <img
          alt="Oby Ezedunka"
          className="w-full h-full object-cover md:object-center object-bottom"
          src={imgObyImage}
        />
      </motion.div>

      {/* Floating Elements Container - relative to Hero */}
      <div className="relative w-full h-full max-w-full mx-auto z-10 pointer-events-none flex justify-center">
        <div className="relative w-full max-w-[669px] h-full">
          {/* Top Left Floating Image */}
          <div className="absolute left-[33px] md:left-[33px] top-[83px] md:top-[83px]">
            <FloatingImage />
          </div>

          {/* Center Top Cake */}
          <div className="absolute left-1/2 -translate-x-1/2 top-[-16px]">
            <Cake />
          </div>

          {/* Happy Birthday Text - Top Right area */}
          <div className="absolute right-[30px] top-[100px] md:right-[70px] md:top-[120px]">
            <HappyBirthdayText />
          </div>

          {/* Text Content and Button - Stacked and Fixed to Bottom */}
          <motion.div
            className="absolute bottom-[72px] w-full flex flex-col items-center gap-6 z-20"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          >
            <div className="text-center">
              <h1 className="text-[#3a3a3a] text-[48px] md:text-[64px] leading-tight" style={{ fontFamily: 'Damion, cursive' }}>
                Oby Ezedunka
              </h1>
              <p className="font-sans font-medium text-[#3a3a3a] text-[18px] md:text-[20px] mt-2">
                COO, Phreetech
              </p>
            </div>

            {/* CTA Button */}
            <motion.button
              onClick={onWriteMessage}
              className="group relative bg-[#e0115f] flex gap-[8px] items-center px-[24px] py-[16px] rounded-[16px] transition-transform active:scale-95 hover:bg-[#c90f55] shadow-lg pointer-events-auto cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="absolute inset-0 border border-[#cc0f57] rounded-[16px] shadow-[0px_3px_0px_0px_#cc0f57] pointer-events-none" />
              <Pen />
              <span className="font-sans text-[16px] text-white relative z-10">
                Write Oby a message
              </span>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}