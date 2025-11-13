import React from 'react'
import { BsEmojiSmile, BsThreeDots } from 'react-icons/bs'
import { LuMessageSquare } from 'react-icons/lu'
import Image from 'next/image'
import profileImage from "@/assets/events/person2.png";
import { CiSearch } from 'react-icons/ci';
import { IoMdContact } from "react-icons/io";
import { FaBoltLightning } from "react-icons/fa6";
import { AiOutlineFileAdd } from "react-icons/ai";


export default function MessageCenterPage() {
  return (
    <div >
      <h1 className='text-[#272B30] font-semibold text-4xl py-5 mx-10'>Message Center</h1>
      <div className='flex gap-2 h-[calc(100vh-200px)]  mx-10 bg-white p-2'>
        <div className='w-1/3 flex flex-col'>
          <div className="flex items-center gap-2 h-[40px] bg-[#F4F4F4] rounded-xl p-1">
            <button className="py-1 px-6 text-sm rounded-xl bg-white flex-grow flex items-center font-semibold text-[#1A1D1F] gap-2"><IoMdContact />Investors</button>
            <button className="py-2 px-4 text-sm rounded-xl flex-grow flex items-center font-semibold text-[#6F767E] gap-2"><FaBoltLightning />
              Everyone</button>
          </div>

          <div className="flex gap-2 mt-5 border-b flex-1">

            <div className='w-full'>
              
              <div className="flex gap-2 border-b p-2 hover:bg-[#EFEFEF] ease-in-out duration-300">
                <div>
                  <div className="bg-[#FFBC99] rounded-full relative h-12 w-12 flex items-center justify-center p-1 ">
                    <Image
                      src={profileImage}
                      className="rounded-full h-12 w-12 object-cover"
                      alt="Profile Image"
                    />
                    <div className="absolute bottom-0 right-0 bg-[#2A85FF] rounded-full p-1">
                      <LuMessageSquare className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>
                <div className="flex flex-col w-full">
                  <div className="flex justify-between items-center">
                    <div>
                      <h2>Jarret Waelchi</h2>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[#9A9FA5] font-semibold text-sm">3:30 PM</span>
                      <div className="h-3 w-3 rounded-full bg-blue-500"></div>
                    </div>
                  </div>
                  <div>
                    <p className="text-gray-700 text-sm">When do you release the coded...</p>
                  </div>
                </div>
              </div>
              <div className="flex gap-2 border-b p-2 hover:bg-[#EFEFEF] ease-in-out duration-300">
                <div>
                  <div className="bg-[#FFBC99] rounded-full relative h-12 w-12 flex items-center justify-center p-1 ">
                    <Image
                      src={profileImage}
                      className="rounded-full h-12 w-12 object-cover"
                      alt="Profile Image"
                    />
                    <div className="absolute bottom-0 right-0 bg-[#2A85FF] rounded-full p-1">
                      <LuMessageSquare className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>
                <div className="flex flex-col w-full">
                  <div className="flex justify-between items-center">
                    <div>
                      <h2>Jarret Waelchi</h2>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[#9A9FA5] font-semibold text-sm">3:30 PM</span>
                      <div className="h-3 w-3 rounded-full bg-blue-500"></div>
                    </div>
                  </div>
                  <div>
                    <p className="text-gray-700 text-sm">When do you release the coded...</p>
                  </div>
                </div>
              </div>
              <div className="flex gap-2 border-b p-2 hover:bg-[#EFEFEF] ease-in-out duration-300">
                <div>
                  <div className="bg-[#FFBC99] rounded-full relative h-12 w-12 flex items-center justify-center p-1 ">
                    <Image
                      src={profileImage}
                      className="rounded-full h-12 w-12 object-cover"
                      alt="Profile Image"
                    />
                    <div className="absolute bottom-0 right-0 bg-[#2A85FF] rounded-full p-1">
                      <LuMessageSquare className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>
                <div className="flex flex-col w-full">
                  <div className="flex justify-between items-center">
                    <div>
                      <h2>Jarret Waelchi</h2>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[#9A9FA5] font-semibold text-sm">3:30 PM</span>
                      <div className="h-3 w-3 rounded-full bg-blue-500"></div>
                    </div>
                  </div>
                  <div>
                    <p className="text-gray-700 text-sm">When do you release the coded...</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
          <div className='h-[72px] p-4'>
            <div className="flex items-center gap-[12px] relative">
              <input
                type="text"
                className="pl-10 pr-4 border rounded-xl w-[360px] h-[48px] focus:outline-none bg-[#F4F4F4]"
                placeholder="Search..."
              />
              <button className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-500">
                <CiSearch className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
        <div className='w-2/3 border-2 border-[#EFEFEF] flex flex-col'>
          <div className='bg-[#EFEFEF] p-4 flex items-center justify-between'>
            <div>
              <div>
                <h4 className='font-semibold text-xl text-[#1A1D1F]'>Orval Casper</h4>
              </div>
              <div className='flex items-center'>
                <div className='pr-2'>
                  <p className='text-[#6F767E]'>Investment since: Sep 2021</p>
                </div>
                <div className='border-x-2 border-[#6F767E] px-2'>
                  <p className='text-[#6F767E]'>Invested: <span className='text-[#33383F] font-bold'>21 times</span></p>
                </div>
                <div className='pl-2'>
                  <p className='text-[#6F767E] '>Lifetime: <span className='text-[#33383F] font-bold'>$1235.00</span></p>
                </div>
              </div> 
            </div>
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center cursor-pointer">
              <BsThreeDots />
            </div>
          </div>
          <div className='flex-1 p-4 overflow-y-scroll'>
            <div className='text-center py-4'>
              <button className='text-center py-1 px-4 font-bold border-2 rounded border-[#EFEFEF]'>Load Conversation</button>
            </div>
            <div className='flex gap-4'>
              <div>
                <div className="bg-[#FFBC99] rounded-full relative h-12 w-12 flex items-center justify-center p-1 ">
                  <Image
                    src={profileImage}
                    className="rounded-full h-12 w-12 object-cover"
                    alt="Profile Image"
                  />
                 
                </div>
              </div>
              <div className='my-5'>
                <h4 className='font-semibold text-[#6F767E]'>Orval Casper</h4>
                <div>
                  <p className='font-semibold text-[#1A1D1F]'>When do you release the coded for the Fleet - Travel kit?</p>
                  <a href='#' className='text-[#2A85FF] hover:underline' >https://ui8.net/product-link</a>
                </div>
              </div> 
            </div>
            <div className='flex gap-4'>
              <div>
                <div className="bg-[#FFBC99] rounded-full relative h-12 w-12 flex items-center justify-center p-1 ">
                  <Image
                    src={profileImage}
                    className="rounded-full h-12 w-12 object-cover"
                    alt="Profile Image"
                  />
                 
                </div>
              </div>
              <div>
                <h4 className='font-semibold text-[#6F767E]'>Orval Casper</h4>
                <div>
                  <p className='text-[#1A1D1F]'>Hi @orval, thanks for contacting.</p>
                  <p className='text-[#1A1D1F]'>
                    Yes, I’m working on it. It would be released next 2 weeks. You could check the progress here <a href='#' className='text-[#2A85FF] hover:underline' >https://ui8.net/product-link</a>
                  </p>
                  <p className='my-4 text-[#1A1D1F]'>
                    Thanks for your patience and understanding. 🙌
                  </p>
                  <p className='text-[#1A1D1F]'>Regards</p>
                  <p className='my-4 text-[#1A1D1F]'>Br</p>
                </div>
              </div> 
            </div>
            
          </div>
          <div className="h-[64px] p-4 flex items-center gap-2">
            
            <div className="flex gap-4 items-center">
              <AiOutlineFileAdd />
              <BsEmojiSmile />
            </div>

            
            <div className="flex-1">
              <div className="flex w-full items-center relative">
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full border border-gray-300 rounded px-4 py-2 pr-20 outline-none focus:border-gray-300"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-[#2A85FF] text-white py-1 px-3 rounded"
                >
                  Send
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
