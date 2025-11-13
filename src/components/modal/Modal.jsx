"use client";
import React, { useState } from "react";

// import { RxCross1 } from "react-icons/rx";
import CustomBackDrop from "./CustomBackDrop";
import { motion } from "framer-motion";

const Modal = ({ closeModal, children }) => {
  const [isClosing, setIsClosing] = useState(false);

  const handleCloseModal = () => {
    setIsClosing(true);
    setTimeout(closeModal, 500);
  };

  const modalVariants = {
    hidden: { scale: 0.5, opacity: 0 },
    visible: { scale: 1, opacity: 1 },
    exit: { scale: 0.9, opacity: 0, transition: { duration: 0.3 } },
  };

  return (
    <div className="fixed inset-0 top-0 z-50 flex w-screen items-center justify-center overflow-y-auto">
      <CustomBackDrop onClose={handleCloseModal} />

      <motion.section
        className={`custom-scrollbar  relative z-10 max-h-full overflow-y-auto rounded-2xl bg-white px-5 py-5 sm:px-10  `}
        variants={modalVariants}
        initial="hidden"
        animate={isClosing ? "exit" : "visible"}
        transition={{ duration: isClosing ? 0.5 : 0.3 }}
      >
        {/* <RxCross1
          className="absolute right-5 top-5 cursor-pointer hover:text-red-500"
          size={30}
          onClick={handleCloseModal}
        /> */}

        {children}
      </motion.section>
    </div>
  );
};

export default Modal;
