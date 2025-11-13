import React from "react";
import { BsWifi } from "react-icons/bs";
import { GoPlus } from "react-icons/go";
import { RxLightningBolt } from "react-icons/rx";

const MonthlyPayment = () => {
  return (
    <div className="bg-white  p-5 rounded-xl shadow-sm h-[62%] flex flex-col justify-between">
      <div className="flex justify-between ">
        <p className="text-xl md:text-2xl font-semibold">Monthly payment</p>{" "}
        <button className="rounded-2xl border-2 border-gray-300 px-4 py-1.5 flex gap-2 items-center">
          Add <GoPlus />
        </button>
      </div>

      <section className="flex flex-col gap-7">
        {/* First Div */}
        <div className="flex justify-between items-center">
          {/* Icon in Colored Box */}
          <div className="flex gap-5 items-center">
            <div className="bg-[#FA726A] rounded-lg md:rounded-2xl size-7 md:size-14 text-white flex items-center justify-center">
              <RxLightningBolt className="text-lg md:text-2xl" />
            </div>
            {/* Texts */}
            <div className="flex flex-col gap-1">
              <p className="text-lg font-semibold">Electricity</p>
              <p className="text-sm text-gray-600">Pay before 15 July</p>
            </div>
          </div>

          <p className="text-xl font-bold flex items-center">$29.99</p>

          <button className="px-5 py-3 bg-[#9664FF] text-white rounded-2xl ">
            Buy Now
          </button>
        </div>

        {/* Second Div */}
        <div className="flex justify-between items-center">
          {/* Icon in Colored Box */}
          <div className="flex gap-5 items-center">
            <div className="bg-[#FD6EC4]  rounded-lg md:rounded-2xl size-7 md:size-14 text-white flex items-center justify-center">
              <BsWifi size={22} />
            </div>
            {/* Texts */}
            <div className="flex flex-col gap-1 ">
              <p className="text-lg font-semibold">Internet</p>
              <p className="text-sm text-gray-600">Pay before 17 July</p>
            </div>
          </div>
          {/* Price Text */}
          <p className="text-xl font-bold flex items-center">$29.99</p>
          {/* Button */}
          <button className="px-5 py-3 bg-[#9664FF] text-white rounded-2xl ">
            Buy Now
          </button>
        </div>
      </section>
    </div>
  );
};

export default MonthlyPayment;
