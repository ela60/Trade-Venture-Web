import Image from "next/image";
import { BsFillMicMuteFill } from "react-icons/bs";
import { FaPen, FaVideo } from "react-icons/fa";
import { FaMicrophone, FaVideoSlash } from "react-icons/fa6";
import { IoIosArrowDown, IoIosSend, IoMdSettings } from "react-icons/io";
import { IoPersonAddSharp, IoVolumeMediumSharp } from "react-icons/io5";
import { MdCallEnd } from "react-icons/md";
import { SlSizeFullscreen } from "react-icons/sl";
import { TbSquareArrowUpFilled } from "react-icons/tb";
import { FiPaperclip } from "react-icons/fi";

const MeetingRoom = () => {
    return (
        <div className="p-5 flex">
            <div className="bg-white w-full max-w-[850px] p-6 rounded-[8px]">
                <Image src="/meeting.png" alt="room" width={850} height={400} className="rounded-[8px]" />
                <div className="mt-11 bg-white w-full max-w-[850px] p-6 rounded-[8px]">
                    <div className="flex justify-between items-center text-xl text-gray-500">
                        <div className="text-xl">
                            <IoVolumeMediumSharp />
                        </div>
                        <div className="flex justify-between items-center">
                            <TbSquareArrowUpFilled className="mr-4" />
                            <FaMicrophone className="mx-4" />
                            <div>
                                <button className="bg-blue-500 mx-4 rounded-3xl p-4 text-white font-bold">
                                    <MdCallEnd />
                                </button>
                            </div>
                            <FaVideo className="mx-4 " />
                            <IoMdSettings className="ml-4 " />
                        </div>
                        <div>
                            <SlSizeFullscreen />
                        </div>
                    </div>
                </div>
            </div>
            <div className="w-full max-w-[440px] p-6 rounded-[8px] border border-gray-200" style={{ backgroundColor: "#f6fafc" }}>
                <div>
                    <div className="flex justify-between">
                        <h3>Participant (5)</h3>
                        <button className="ml-4">
                            <IoPersonAddSharp />
                        </button>
                    </div>
                    <div className="flex mt-4 justify-between">
                        <div className="flex items-center">
                            <Image
                                src="/1.jpg"
                                width={25}
                                height={25}
                                className="rounded-full object-cover"
                                alt="avatar"
                            />
                            <span className="ml-3 text-sm text-gray-400">
                                Akbar Hussain
                            </span>
                        </div>
                        <div className="flex items-center text-green-500">
                            <button className="mr-2">Host</button>
                            <button className="mx-2">
                                <FaMicrophone />
                            </button>
                            <button className="ml-2">
                                <FaVideo />
                            </button>
                        </div>
                    </div>
                    <div className="flex mt-4 justify-between">
                        <div className="flex items-center">
                            <Image
                                src="/1.jpg"
                                width={25}
                                height={25}
                                className="rounded-full object-cover"
                                alt="avatar"
                            />
                            <span className="ml-3 text-sm text-gray-400">
                                Aneesh Menon
                            </span>
                        </div>
                        <div className="flex items-center text-green-500">
                            <button className="mx-2 text-gray-300">
                                <BsFillMicMuteFill />
                            </button>
                            <button className="ml-2">
                                <FaVideo />
                            </button>
                        </div>
                    </div>
                    <div className="flex mt-4 justify-between">
                        <div className="flex items-center">
                            <Image
                                src="/1.jpg"
                                width={25}
                                height={25}
                                className="rounded-full object-cover"
                                alt="avatar"
                            />
                            <span className="ml-3 text-sm text-gray-400">
                                Jonathan Sasi
                            </span>
                        </div>
                        <div className="flex items-center text-green-500">
                            <button className="mx-2">
                                <FaMicrophone />
                            </button>
                            <button className="ml-2 text-gray-300">
                                <FaVideoSlash />
                            </button>
                        </div>
                    </div>
                    <div className="flex mt-4 justify-between">
                        <div className="flex items-center">
                            <Image
                                src="/1.jpg"
                                width={25}
                                height={25}
                                className="rounded-full object-cover"
                                alt="avatar"
                            />
                            <span className="ml-3 text-sm text-gray-400">
                                Riksa Thakur
                            </span>
                        </div>
                        <div className="flex items-center text-green-500">
                            <button className="mx-2">
                                <FaMicrophone />
                            </button>
                            <button className="ml-2 text-gray-300">
                                <FaVideoSlash />
                            </button>
                        </div>
                    </div>
                    <div className="flex mt-4 justify-between">
                        <div className="flex items-center">
                            <Image
                                src="/1.jpg"
                                width={25}
                                height={25}
                                className="rounded-full object-cover"
                                alt="avatar"
                            />
                            <span className="ml-3 text-sm text-gray-400">
                                Natalia
                            </span>
                        </div>
                        <div className="flex items-center text-green-500">
                            <button className="mx-2 text-gray-300">
                                <BsFillMicMuteFill />
                            </button>
                            <button className="ml-2">
                                <FaVideo />
                            </button>
                        </div>
                    </div>
                    <div className="flex mt-4 justify-between">
                        <div className="flex items-center">
                            <Image
                                src="/1.jpg"
                                width={25}
                                height={25}
                                className="rounded-full object-cover"
                                alt="avatar"
                            />
                            <span className="ml-3 text-sm text-gray-400">
                                Alia Thakur
                            </span>
                        </div>
                        <div className="flex items-center text-green-500">
                            <button className="mx-2 text-gray-300">
                                <BsFillMicMuteFill />
                            </button>
                            <button className="ml-2">
                                <FaVideo />
                            </button>
                        </div>
                    </div>
                </div>
                <div>
                    <div className="mt-11 bg-white shadow-md w-full p-6 rounded-[8px]">
                        <div className="flex justify-between">
                            <h1 className="font-bold text-lg">Chat Room</h1>
                            <button>
                                <IoIosArrowDown />
                            </button>
                        </div>
                        <div className="mt-2 flex text-sm text-blue-700 ">
                            <span><FaPen /></span>
                            <span className="ml-2">Riksa Thakus is Typing..</span>
                        </div>
                        <div className="flex justify-center my-5">
                            <span className="text-sm text-gray-400">2 hours ago</span>
                        </div>
                        <div>
                            <div className="flex items-center">
                                <Image
                                    src="/1.jpg"
                                    width={25}
                                    height={25}
                                    className="rounded-full object-cover"
                                    alt="avatar"
                                />
                                <span class="ml-2 bg-green-100 text-gray-800 px-4 py-2 rounded-xl  max-w-xs">
                                    Can u hear my voice
                                </span>
                            </div>
                            <div className="flex items-center justify-end mt-3">
                                <span class="mr-2 bg-green-500 text-white px-4 py-2 rounded-xl  max-w-xs">
                                    Can u hear my voice
                                </span>
                                <Image
                                    src="/1.jpg"
                                    width={25}
                                    height={25}
                                    className="rounded-full object-cover"
                                    alt="avatar"
                                />
                            </div>
                            <div className="flex items-center mt-3">
                                <Image
                                    src="/1.jpg"
                                    width={25}
                                    height={25}
                                    className="rounded-full object-cover"
                                    alt="avatar"
                                />
                                <span class="ml-2 bg-green-100 text-gray-800 px-4 py-2 rounded-xl  max-w-xs">
                                    Can u hear my voice
                                </span>
                            </div>
                        </div>
                        <div className="flex justify-between items-center mt-6 relative">
                            <div className="w-full relative">
                                <input
                                    type="text"
                                    placeholder="Message"
                                    className="w-full p-2 pl-10 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-600"
                                    style={{ backgroundColor: "#f4f4f4" }}
                                />
                                <input
                                    type="file"
                                    className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-500 opacity-0 cursor-pointer"
                                    style={{ width: '20px', height: '20px' }}
                                />
                                <FiPaperclip
                                    className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none cursor-pointer"
                                    size={20}
                                />
                            </div>
                            <button type="submit" className="rounded-full bg-green-500 text-white text-2xl font-bold p-2 ml-3">
                                <IoIosSend />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MeetingRoom;
