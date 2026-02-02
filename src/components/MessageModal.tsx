import React from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import svgPaths from "../imports/svg-ii4frspabb";

interface MessageFormData {
  name: string;
  message: string;
}

interface MessageModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: MessageFormData) => void;
}

export function MessageModal({
  isOpen,
  onClose,
  onSubmit,
}: MessageModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<MessageFormData>({
    defaultValues: {
      name: "",
      message: "",
    },
  });

  const message = watch("message", "");
  const messageLength = message.length;
  const maxLength = 1000; // Approximately 150 words

  const [isMessageFocused, setIsMessageFocused] =
    React.useState(false);
  const [isNameFocused, setIsNameFocused] =
    React.useState(false);

  const handleFormSubmit = async (data: MessageFormData) => {
    try {
      await onSubmit(data);
      reset();
      onClose();
    } catch (error) {
      console.error("Submission error", error);
    }
  };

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
            className="fixed inset-0 m-4 md:m-auto w-[calc(100%-32px)] md:w-full max-w-[500px] h-fit z-50 bg-white rounded-[40px] shadow-2xl overflow-hidden"
          >
            {/* Form */}
            <form
              onSubmit={handleSubmit(handleFormSubmit)}
              className="px-4 md:px-6 py-6 space-y-6"
            >
              {/* Header */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.3 }}
                className="flex items-start justify-between w-full"
              >
                <div className="flex flex-col gap-2">
                  <h2 className="font-serif italic text-[28px] md:text-[32px] leading-[40px] text-[#001d3d]">
                    Write a Message
                  </h2>
                  <p className="font-sans text-[14px] md:text-[16px] leading-[22px] md:leading-[24px] text-[#707070]">
                    Tell us your favourite memory of Oby,
                    something you admire about her or leave her
                    a kind birthday wish.
                  </p>
                </div>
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
              </motion.div>

              {/* Message Field */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.3 }}
                className="flex flex-col gap-[6px]"
              >
                <label
                  htmlFor="message"
                  className="font-sans font-medium text-[14px] md:text-[16px] leading-[22px] md:leading-[24px] text-[#001d3d]"
                >
                  Your Message
                </label>
                <div className="relative">
                  <div className="bg-[#f8f8f8] rounded-[12px] relative">
                    <textarea
                      {...register("message", {
                        required: "Message is required",
                        maxLength: {
                          value: maxLength,
                          message: `Message cannot exceed ${maxLength} characters`,
                        },
                      })}
                      id="message"
                      rows={4}
                      maxLength={maxLength}
                      className="w-full px-4 py-3 bg-transparent rounded-[12px] outline-none resize-none font-sans text-[14px] md:text-[16px] leading-[22px] md:leading-[24px] text-[#001d3d] placeholder:text-[#bababa] relative z-10"
                      placeholder="Oby is the best...."
                      onFocus={() => setIsMessageFocused(true)}
                      onBlur={() => setIsMessageFocused(false)}
                    />
                    <div className="px-4 pb-3 relative z-10">
                      <p className="font-sans text-[12px] leading-[16px] text-[#bababa]">
                        {messageLength}/{maxLength}
                      </p>
                    </div>
                    <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_4px_0px_rgba(236,239,244,0.3)] z-0" />
                    <div
                      aria-hidden="true"
                      className={`absolute border-solid inset-0 pointer-events-none rounded-[12px] transition-colors z-0 ${isMessageFocused ? "border-[1.5px] border-[#e0115f]" : "border-[0.75px] border-[#f4f4f4]"}`}
                    />
                  </div>
                  {errors.message && (
                    <p className="text-[#e0115f] text-sm mt-1">
                      {errors.message.message}
                    </p>
                  )}
                </div>
              </motion.div>

              {/* Name Field */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.3 }}
                className="flex flex-col gap-[6px]"
              >
                <label
                  htmlFor="name"
                  className="font-sans font-medium text-[14px] md:text-[16px] leading-[22px] md:leading-[24px] text-[#001d3d]"
                >
                  Name
                </label>
                <div className="relative">
                  <div className="bg-[#f8f8f8] rounded-[12px] h-[44px] relative">
                    <input
                      {...register("name", {
                        required: "Name is required",
                      })}
                      id="name"
                      type="text"
                      className="w-full h-full px-4 py-3 bg-transparent rounded-[12px] outline-none font-sans text-[14px] md:text-[16px] leading-[22px] md:leading-[24px] text-[#001d3d] placeholder:text-[#bababa] relative z-10"
                      placeholder="John Doe"
                      onFocus={() => setIsNameFocused(true)}
                      onBlur={() => setIsNameFocused(false)}
                    />
                    <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_4px_0px_rgba(236,239,244,0.3)] z-0" />
                    <div
                      aria-hidden="true"
                      className={`absolute border-solid inset-0 pointer-events-none rounded-[12px] transition-colors z-0 ${isNameFocused ? "border-[1.5px] border-[#e0115f]" : "border-[0.75px] border-[#f4f4f4]"}`}
                    />
                  </div>
                  {errors.name && (
                    <p className="text-[#e0115f] text-sm mt-1">
                      {errors.name.message}
                    </p>
                  )}
                </div>
              </motion.div>

              {/* Submit Button */}
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.3 }}
                type="submit"
                disabled={isSubmitting}
                className="relative w-full bg-[#e0115f] text-white font-sans font-medium text-[16px] py-3 rounded-[16px] hover:bg-[#c90f55] active:scale-[0.98] transition-all shadow-[0px_3px_0px_0px_#cc0f57] disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
              >
                {isSubmitting ? "Sending..." : "Submit Message"}
              </motion.button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}