// InputField.jsx
import React from "react";

const InputField = ({ id, label, type = "text", placeholder }) => (
  <label htmlFor={id} className="text-sm text-gray-700 w-full">
    {label}
    <input
      type={type}
      id={id}
      placeholder={placeholder}
      className="mt-2 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
      style={{ backgroundColor: "#f4f4f4" }}
    />
  </label>
);

export default InputField;
