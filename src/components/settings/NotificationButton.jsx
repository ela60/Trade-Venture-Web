// NotificationButton.jsx
import React from "react";

const NotificationButton = ({ isOn, toggleNotification }) => (
  <button
    onClick={toggleNotification}
    className={`mt-2 text-white flex items-center space-x-1 rounded-lg p-2 px-6 ${
      isOn ? "bg-green-600 hover:text-gray-700" : "bg-gray-600"
    }`}
  >
    {isOn ? "Notification On" : "Notification Off"}
  </button>
);

export default NotificationButton;
