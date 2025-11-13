'use client'
import { Dialog, DialogContent } from '@/components/dialog/Dialog';
import Image from 'next/image';
import React, { useState } from 'react';
import { CiFilter } from 'react-icons/ci';
import { FiEdit3, FiSearch } from 'react-icons/fi';
import { LiaUserSolid } from 'react-icons/lia';
import { MdOutlineStore } from 'react-icons/md';
import { RiAccountBoxLine, RiCalendarCloseLine } from 'react-icons/ri';

const OpportunityList = () => {
    const [visible, setVisible] = useState(false);

    const openModal = () => {
        setVisible(true);
    };

    return (
        <div className='p-4 bg-white mt-2'>
            <div className="flex justify-between">
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                        <FiSearch className="text-gray-400" size={20} />
                    </div>
                    <input
                        type="text"
                        placeholder="Search..."
                        className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                </div>
                <div className='flex'>
                    <button className="text-sm text-gray-500 hover:text-gray-700 flex items-center space-x-1 border border-gray-300 rounded-lg p-2 pt-2 pr-4 pb-2 pl-4 font-bold mr-2">
                        <CiFilter />
                        <span>Filter </span>
                    </button>
                    <button className="text-sm text-gray-500 hover:text-gray-700 flex items-center space-x-1 border border-gray-300 rounded-lg p-2 pt-2 pr-4 pb-2 pl-4 font-bold ml-2" onClick={() => openModal()}>
                        <FiEdit3 />
                        <span>Add </span>
                    </button>
                </div>
            </div>
            <div>
                <div className="overflow-x-auto">
                    <table className="min-w-full shadow-lg mt-5 border-collapse border border-gray-300">
                        <thead className="bg-gray-100">
                            <tr className='text-start'>
                                <th className="px-4 py-2">
                                    <input type="checkbox" name="select" id="" />
                                </th>
                                <th className="px-4 py-2 text-start">Opportunity Name</th>
                                <th className="px-4 py-2">
                                    <span className='flex items-center'>
                                        <span><RiAccountBoxLine /> </span>
                                        <span className='ml-2'>Account Name </span>
                                    </span>
                                </th>
                                <th className="px-4 py-2">
                                    <span className='flex items-center'>
                                        <span><MdOutlineStore /> </span>
                                        <span className='ml-2'>Stage</span>
                                    </span>
                                </th>
                                <th className="px-4 py-2">
                                    <span className='flex items-center'>
                                        <span><RiCalendarCloseLine />  </span>
                                        <span className='ml-2'>Close Date</span>
                                    </span>
                                </th>
                                <th className="px-4 py-2">
                                    <span className='flex items-center'>
                                        <span><LiaUserSolid /> </span>
                                        <span className='ml-2'>Opportunity Owner Allias</span>
                                    </span>
                                </th>
                                <th>...</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className='text-start border-collapse border border-gray-300'>
                                <td className="px-4 py-2">
                                    <input type="checkbox" name="select" id="" />
                                </td>
                                <td className="px-4 py-2">Acme 140 Widgetes Sample</td>
                                <td className="px-4 py-2 text-[#717171]">John Doe</td>
                                <td className="px-4 py-4">
                                    <button className="p-2 rounded-2xl bg-[#f9e3fb] text-blue-600">
                                        Negotiation
                                    </button>
                                </td>
                                <td className="px-4 py-2 text-[#717171]">20-10-23</td>
                                <td className="px-4 py-2 text-[#717171]">Shosha</td>
                                <td className="px-4 py-2">....</td>
                            </tr>
                            <tr className='text-start border-collapse border border-gray-300'>
                                <td className="px-4 py-2">
                                    <input type="checkbox" name="select" id="" />
                                </td>
                                <td className="px-4 py-2">Acme 140 Widgetes Sample</td>
                                <td className="px-4 py-2 text-[#717171]">John Doe</td>
                                <td className="px-4 py-4">
                                    <button className="p-2 rounded-2xl bg-[#f9e3fb] text-blue-600">
                                        Negotiation
                                    </button>
                                </td>
                                <td className="px-4 py-2 text-[#717171]">20-10-23</td>
                                <td className="px-4 py-2 text-[#717171]">Shosha</td>
                                <td className="px-4 py-2">....</td>
                            </tr>
                            <tr className='text-start border-collapse border border-gray-300'>
                                <td className="px-4 py-2">
                                    <input type="checkbox" name="select" id="" />
                                </td>
                                <td className="px-4 py-2">Acme 140 Widgetes Sample</td>
                                <td className="px-4 py-2 text-[#717171]">John Doe</td>
                                <td className="px-4 py-4">
                                    <button className="p-2 rounded-2xl bg-[#f9e3fb] text-blue-600">
                                        Negotiation
                                    </button>
                                </td>
                                <td className="px-4 py-2 text-[#717171]">20-10-23</td>
                                <td className="px-4 py-2 text-[#717171]">Shosha</td>
                                <td className="px-4 py-2">....</td>
                            </tr>
                            <tr className='text-start border-collapse border border-gray-300'>
                                <td className="px-4 py-2">
                                    <input type="checkbox" name="select" id="" />
                                </td>
                                <td className="px-4 py-2">Acme 140 Widgetes Sample</td>
                                <td className="px-4 py-2 text-[#717171]">John Doe</td>
                                <td className="px-4 py-4">
                                    <button className="p-2 rounded-2xl bg-[#f9e3fb] text-blue-600">
                                        Negotiation
                                    </button>
                                </td>
                                <td className="px-4 py-2 text-[#717171]">20-10-23</td>
                                <td className="px-4 py-2 text-[#717171]">Shosha</td>
                                <td className="px-4 py-2">....</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
            <Dialog
                open={visible}
                onOpenChange={(open) => setVisible(open)}
            >
                <DialogContent className="bg-white"
                >
                    <h1 className="text-xl font-bold">New Opportunities</h1>
                    <p className='font-bold'>Oppotunities Information</p>
                    <hr />
                    <div className="grid gap-4">
                        <label
                            htmlFor="companyName"
                            className="text-sm text-gray-700"
                        >
                            Company Name *
                            <input
                                type="text"
                                id="companyName"
                                placeholder="Amy Jordan (Sample)"
                                className="mt-2 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
                                style={{ backgroundColor: "#f4f4f4" }}
                            />
                        </label>
                        <div className="flex">
                            <label
                                htmlFor="opportunitesName"
                                className=" mr-3 text-sm text-gray-700 w-full"
                            >
                                Opportunities Name *
                                <input
                                    type="text"
                                    id="opportunitesName"
                                    placeholder="Murad Hasan"
                                    className="mt-2 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
                                    style={{ backgroundColor: "#f4f4f4" }}
                                />
                            </label>
                            <label
                                htmlFor="amount"
                                className="text-sm text-gray-700 w-full"
                            >
                                Amount
                                <input
                                    type="text"
                                    id="amount"
                                    placeholder="$600000"
                                    className="mt-2 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
                                    style={{ backgroundColor: "#f4f4f4" }}
                                />
                            </label>
                        </div>
                        <div className="flex">
                            <label
                                htmlFor="closeDate"
                                className=" mr-3 text-sm text-gray-700 w-full"
                            >
                                Close Date *
                                <input
                                    type="date"
                                    id="closeDate"
                                    className="mt-2 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
                                    style={{ backgroundColor: "#f4f4f4" }}
                                />
                            </label>
                            <label htmlFor="stage" className="text-sm text-gray-700 w-full">
                                Stage
                                <select
                                    id="stage"
                                    className="mt-2 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
                                    style={{ backgroundColor: "#f4f4f4" }}
                                >
                                    <option value="">Select a stage</option>
                                    <option value="seed">Seed</option>
                                    <option value="series-a">Series A</option>
                                    <option value="series-b">Series B</option>
                                    <option value="series-c">Series C</option>
                                </select>
                            </label>
                        </div>
                        <label
                            htmlFor="probability"
                            className="text-sm text-gray-700"
                        >
                            Probality (%)
                            <input
                                type="text"
                                id="probability"
                                placeholder="00%"
                                className="mt-2 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
                                style={{ backgroundColor: "#f4f4f4" }}
                            />
                        </label>
                        <label
                            htmlFor="nextStep"
                            className="text-sm text-gray-700"
                        >
                            Next Step
                            <input
                                type="text"
                                id="nextStep"
                                placeholder="date and time next meeting book"
                                className="mt-2 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
                                style={{ backgroundColor: "#f4f4f4" }}
                            />
                        </label>
                        <div className="flex justify-end">
                            <button onClick={() => setVisible(false)}
                                className='px-4 py-2 border text-sm border-gray-400 rounded-xl mr-4'>
                                Cancel
                            </button>
                            <button type='submit' className='bg-green-400 text-white text-sm px-10ashik/opportunity-list py-2 px-10 border rounded-xl mr-4'>
                                Create New
                            </button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default OpportunityList;