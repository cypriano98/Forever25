import React from "react";
import { motion, AnimatePresence } from "motion/react";
import svgPaths from "../imports/svg-9y0looejdp";

interface PreMessageModalProps {
  isOpen: boolean;
  onClose: () => void;
  onContinue: () => void;
}

export function PreMessageModal({
  isOpen,
  onClose,
  onContinue,
}: PreMessageModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[rgba(0,29,61,0.5)] backdrop-blur-sm z-50 flex items-center justify-center"
          />

          {/* Modal */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{
              type: "spring",
              damping: 25,
              stiffness: 300,
            }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100%-32px)] md:w-full max-w-[500px] z-50 bg-white rounded-[40px] shadow-2xl overflow-hidden"
          >
            <div className="px-4 md:px-6 py-6">
              {/* Header */}
              <div className="flex items-start justify-between w-full mb-2">
                <h2 className="font-serif italic text-[28px] md:text-[32px] leading-[40px] text-[#001d3d] flex-1 pr-4">
                  Hollup...One Min Please
                </h2>
                <button
                  type="button"
                  onClick={onClose}
                  className="bg-[#f8f8f8] p-2 rounded-[16px] shrink-0 hover:bg-[#e8e8e8] transition-colors cursor-pointer"
                >
                  <svg
                    className="size-5"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 20 20"
                  >
                    <path
                      d={svgPaths.p4520b80}
                      stroke="#001D3D"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.25"
                    />
                  </svg>
                </button>
              </div>

              {/* Description */}
              <p className="font-sans text-[14px] md:text-[16px] leading-[22px] md:leading-[24px] text-[#707070] mb-8 w-full">
                We'd appreciate it if you could share a favorite
                memory of Oby or something you admire about her.
                If not, feel free to simply leave her a kind
                birthday wish.
              </p>

              {/* Continue Button */}
              <button
                type="button"
                onClick={onContinue}
                className="relative w-full bg-[#e0115f] text-white font-sans font-medium text-[16px] py-3 rounded-[16px] hover:bg-[#c90f55] active:scale-[0.98] transition-all shadow-[0px_3px_0px_0px_#cc0f57] cursor-pointer flex items-center justify-center gap-2"
              >
                Add My Message
                <svg
                  className="size-5"
                  fill="none"
                  preserveAspectRatio="none"
                  viewBox="0 0 20 20"
                >
                  <path
                    d="M15.4167 10H4.16667"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.25"
                  />
                  <path
                    d={svgPaths.p38cd6a00}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.25"
                  />
                </svg>
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}