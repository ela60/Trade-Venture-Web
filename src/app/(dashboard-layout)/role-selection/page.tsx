import Image from "next/image";
import React from "react";
import confetti from "../../../assets/dashboard/confetti.png";
import investor from "../../../assets/dashboard/investor.png";
import bussinessman from "../../../assets/dashboard/bussinessman.png";
import coFounder from "../../../assets/dashboard/co-founder.png";

const dashboardPage = () => {
  return (
    <div className="lg:h-[650px] md:h-[1034px]  bg-gray-200 overflow-hidden mx-auto py-3 sm:py-6 pt-20 my-auto ">
      <div className="relative max-w-[1055px] lg:[h-696px]   mx-auto bg-white rounded-xl p-6 md:p-10">
        <div className="text-center">
          <Image
            className="w-[100px] h-[100px] md:w-[142px] md:h-[142px] object-cover mx-auto"
            src={confetti}
            alt="confetti"
            width={142}
            height={142}
          />
        </div>

        <div className="mt-6 text-center md:mt-10 flex flex-col">
          <p className="font-inter font-semibold text-2xl md:text-4xl lg:text-[52px] leading-6 md:leading-[64px]">
            Welcome to trade ventures
          </p>
          <h1 className=" text-center mt-4 font-inter font-medium text-base md:text-xl text-gray-600">
            Before continuing, please select a role to continue{" "}
            <span className="text-[#E46363]">(*mandatory)</span>
          </h1>
        </div>

        {/* Grid for role selection */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-10 gap-6">
          {/* StartUp User */}
          <div className="flex flex-col items-center py-6 px-8 rounded-[16px] border-[2px] w-full sm:w-[304px] h-[173px]">
            <Image
              className="w-[84px] h-[84px] object-cover"
              src={bussinessman}
              alt="bussinessman"
              width={84}
              height={84}
            />
            <p className="font-inter font-bold text-[20px] leading-[30px] text-[#032D2C] mt-4 text-center">
              StartUp User
            </p>
          </div>

          {/* Investor */}
          <div className="flex flex-col items-center py-6 px-8 rounded-[16px] border-[2px] w-full sm:w-[304px] h-[173px]">
            <Image
              className="w-[84px] h-[84px] object-cover"
              src={investor}
              alt="investor"
              width={84}
              height={84}
            />
            <p className="font-inter font-bold text-[20px] leading-[30px] text-[#032D2C] mt-4 text-center">
              Investor
            </p>
          </div>

          {/* Co-Founder */}
          <div className="flex flex-col items-center py-6 px-8 rounded-[16px] border-[2px] w-full sm:w-[304px] h-[173px]">
            <Image
              className="w-[84px] h-[84px] object-cover"
              src={coFounder}
              alt="coFounder"
              width={84}
              height={84}
            />
            <p className="font-inter font-bold text-[20px] leading-[30px] text-[#032D2C] mt-4 text-center">
              Co-Founder
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default dashboardPage;
