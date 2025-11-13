import React from "react";
import { MdOutlineAddPhotoAlternate } from "react-icons/md";

const ProfilePictureUploader = () => (
  <div className="w-32 h-32 border-2 border-dashed rounded-xl flex items-center justify-center">
    <div className="flex flex-col items-center p-3">
      <input type="file" id="fileInput" className="hidden" />
      <label htmlFor="fileInput" className="cursor-pointer">
        <MdOutlineAddPhotoAlternate
          size={40}
          className="text-gray-500 hover:text-gray-700"
        />
      </label>
      <p className="text-center text-sm text-gray-500 mt-1">
        Upload your photo
      </p>
    </div>
  </div>
);

export default ProfilePictureUploader;
