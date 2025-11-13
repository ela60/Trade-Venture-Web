const ActionButtons = () => (
  <div className="flex justify-center items-center">
    <button
      className="text-white hover:text-gray-700 flex items-center space-x-1 rounded-lg p-2 px-6"
      style={{ backgroundColor: "#22cd5a" }}
    >
      Update Profile
    </button>
    <button className="ml-7 text-gray-400">Reset</button>
  </div>
);

export default ActionButtons;
