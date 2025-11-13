// import React from "react";

// const CustomBackDrop = ({ onClose, top = "top-0", zIndex = "" }) => {
//   return (
//     <div
//       className={`fixed inset-0 h-full w-full ${top} left-0 ${zIndex} cursor-crosshair bg-white/5 backdrop-blur-lg transition-opacity duration-300`}
//       onClick={onClose}
//     />
//   );
// };

// export default CustomBackDrop;

const CustomBackDrop = ({ onClose, top = "top-0", zIndex = "" }) => {
  return (
    <div
      className={`fixed inset-0 h-full w-full ${top} left-0 ${zIndex} cursor-crosshair bg-black/50 transition-opacity duration-300`}
      onClick={onClose}
    />
  );
};

export default CustomBackDrop;
