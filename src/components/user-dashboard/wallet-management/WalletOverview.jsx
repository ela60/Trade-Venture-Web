"use client";
import React, { useState } from "react";
import Image from "next/image";
import { IoEyeOffOutline } from "react-icons/io5";
import Modal from "@/components/modal/Modal";

const VisaCard = ({ className }) => {
  return (
    <div
      className={`${className} h-52 w-96 overflow-hidden relative rounded-xl text-white`}
    >
      <div className="absolute right-3 top-3">
        <span className="size-52 rounded-full border absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></span>
        <span className="size-36 rounded-full border absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></span>
      </div>
      <div>
        <p className="text-xl mb-3">Card Balance</p>
        <h3 className="text-3xl font-medium">$ 32,000.00</h3>
      </div>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xl mb-3">Visa</p>
          <h3 className="text-xl">**** **** **** **** 3853</h3>
        </div>
        <p className="flex items-center text-xl">5/10</p>
      </div>
    </div>
  );
};

const WalletOverview = () => {
  const [openModal, setOpenModal] = useState(false);
  const handleOpenModal = () => {
    setOpenModal(true);
  };
  const handleCloseModal = () => {
    setOpenModal(false);
  };
  return (
    <section className="p-5 rounded-xl shadow-sm bg-white mt-5 flex flex-col">
      {openModal && (
        <Modal closeModal={handleCloseModal}>
          <div className="flex items-center flex-col px-24 py-10">
            <h2 className="font-semibold text-2xl mb-10">
              Which type You want to select?
            </h2>
            <div className="flex items-center justify-between w-full">
              <div className="flex flex-col items-center">
                <Image
                  src="/dashboard/bank-type.png"
                  alt=""
                  height={80}
                  width={80}
                />
                <h3 className="text-lg mt-2 font-semibold">Bank Account</h3>
              </div>
              <div className="flex flex-col items-center">
                <Image
                  src="/dashboard/card-type.png"
                  alt=""
                  height={80}
                  width={80}
                />
                <h3 className="text-lg mt-2 font-semibold">Card</h3>
              </div>
            </div>
          </div>
        </Modal>
      )}
      <div>
        <div className="flex gap-10 flex-col md:flex-row  ">
          <VisaCard className="visa-gradient-1 p-5 flex flex-col justify-between" />
          <VisaCard className="visa-gradient-2 p-5 flex flex-col justify-between" />
          <div className="flex items-center justify-center">
            <Image
              src="/dashboard/plus-button.svg"
              alt=""
              height={80}
              width={80}
              onClick={handleOpenModal}
              className="cursor-pointer"
            />
          </div>
        </div>

        <div className="mt-10">
          <p className="flex justify-between items-center max-w-96 pb-5">
            <span className="text-xl">Card Information</span>{" "}
            <IoEyeOffOutline size={22} />
          </p>
          <div className="flex gap-10 items-center flex-col md:flex-row">
            <div className="w-96 rounded-xl bg-[#F9F9F9] h-40 grid grid-cols-2 place-content-center gap-y-5  px-5">
              <div>
                <p className="text-gray-600 mb-1">Card name</p>
                <h3 className="text-lg font-medium text-gray-700">
                  Trade ventures
                </h3>
              </div>
              <div>
                <p className="text-gray-600 mb-1">Card no</p>
                <h3 className="text-lg font-medium text-gray-700">
                  **** **** **** 1890
                </h3>
              </div>
              <div>
                <p className="text-gray-600 mb-1">CVV</p>
                <h3 className="text-lg font-medium text-gray-700">***</h3>
              </div>
              <div>
                <p className="text-gray-600 mb-1">Valid until</p>
                <h3 className="text-lg font-medium text-gray-700">05/26</h3>
              </div>
            </div>
            <div className="w-96 rounded-xl bg-[#F9F9F9] h-40 flex flex-col justify-between items-center py-5">
              <p className="text-lg">Total Balance</p>
              <h2 className="text-3xl font-semibold">$81,910.00</h2>
              <p className="text-lg">12.81%</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WalletOverview;
