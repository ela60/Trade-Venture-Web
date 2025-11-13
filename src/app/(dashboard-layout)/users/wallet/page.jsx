"use client";
import React from "react";
import { GoPlus } from "react-icons/go";
import { HiOutlineDotsHorizontal } from "react-icons/hi";

import Statistic from "@/components/user-dashboard/wallet-management/Statistic";
import MonthlyPayment from "@/components/user-dashboard/wallet-management/MonthlyPayment";
import WalletOverview from "@/components/user-dashboard/wallet-management/WalletOverview";
import { BsArrowDownRight, BsArrowUpRight } from "react-icons/bs";

const page = () => {
  return (
    <div className="bg-[#F9F9F9] px-5 py-10 ">
      <div className="flex justify-between">
        <h1 className="text-2xl md:text-4xl font-semibold">
          Wallet Management
        </h1>{" "}
        <button className="rounded-2xl border-2 border-gray-300 px-4 py-1.5 flex gap-2 items-center">
          Add <GoPlus />
        </button>
      </div>
      <WalletOverview />

      <section className="grid grid-cols-1 xl:grid-cols-2 gap-4 w-full h-[450px] mt-5">
        {/* Left Side */}
        <div className="flex flex-col h-full gap-4 ">
          {/* Top Two Divs Side by Side */}
          <div className="grid grid-cols-2 gap-5 h-[38%] ">
            <div className="bg-white h-full p-5 rounded-xl shadow-sm flex flex-col justify-between">
              <p className="flex justify-between items-center">
                <span className="text-lg text-gray-600 font-medium">
                  Earning
                </span>{" "}
                <HiOutlineDotsHorizontal />
              </p>
              <h2 className="text-3xl font-semibold">$81,910.00</h2>
              <div className="text-lg flex item-center gap-1">
                {" "}
                <span className="size-6 rounded-full grid place-items-center bg-violet-100">
                  <BsArrowUpRight className="text-[#9664FF] " size={14} />
                </span>{" "}
                12.81%
              </div>{" "}
            </div>
            <div className="bg-white h-full p-5 rounded-xl shadow-sm flex flex-col justify-between">
              <p className="flex justify-between items-center">
                <span className="text-lg text-gray-600 font-medium">
                  Spending
                </span>{" "}
                <HiOutlineDotsHorizontal />
              </p>
              <h2 className="text-3xl font-semibold">$81,910.00</h2>
              <div className="text-lg flex item-center gap-1">
                {" "}
                <span className="size-6 rounded-full grid place-items-center bg-red-100">
                  <BsArrowDownRight className="text-[#F82E2E] " size={14} />
                </span>{" "}
                12.81%
              </div>
            </div>
          </div>
          {/* Bottom Full-Width Div */}

          <MonthlyPayment />
        </div>

        <Statistic />
      </section>
    </div>
  );
};

export default page;
