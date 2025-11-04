"use client"
import Link from "next/link"
import { useState } from "react"

export default function Home() {
    const [presensi, setShow] = useState(false);

    return (
        <div className="px-[100px] py-[50px]">
            <div className="w-full justify-between flex flex-row bg-[#2f4550]/15 p-[20px] rounded-[20px] mb-[25px] shadow-lg">
                <div>
                    <div className="flex flex-row items-center">
                        <p className="font-bold text-[40px] mr-[10px] text-[#24252a]">Halo,</p>
                        <p className="font-bold text-[40px] bg-[#24252a] text-[#b8dbd9] py-[5px] px-[10px] rounded-[15px]">Muhammad Tristan Haziq!</p>
                    </div>
                    <p className="font-bold text-[30px] text-[#24252a]">Selamat Datang Kembali 👋</p>
                </div>
                <div>
                    <p className="font-semibold bg-[#24252a] text-[#f4f4f9] p-[10px] rounded-[10px]">Rabu, 15 Oktober 2025</p>
                </div>
            </div>
            <div className="flex flex-row">

                <div className="bg-[#2f4550]/15 inline-flex rounded-[20px] items-center w-2/5 mr-[10px] shadow-lg">
                    {presensi ? (
                        <div className="p-[50px] flex items-center">
                            <div className="flex items-center">
                                <div>
                                    <p className="text-[25px] font-semibold text-[#24252a]">Status Presensi :</p>
                                    <p className="text-[50px] font-bold text-[#24252a]">Sudah Presensi</p>
                                    <p className="text-[25px] font-bold text-[#24252a]">Presensi pada jam 5.45</p>
                                </div>
                                <img src="../img/sudah.png" className="w-[110px] h-full ml-[20px]"></img>
                            </div>
                        </div>
                    ) : (
                        <div className="p-[50px]">
                            <div className="flex items-center">
                                <div>
                                    <p className="text-[25px] font-semibold text-[#24252a]">Status Presensi :</p>
                                    <p className="text-[50px] font-bold text-[#24252a]">Belum Presensi</p>
                                    <button onClick={() => setShow(true)} className="flex bg-[#b8dbd9] p-[20px] text-[20px] font-bold rounded-[15px] text-[#24252a] hover:bg-[#24252a] hover:text-[#b8dbd9] transition">Presensi Sekarang!</button>
                                </div>
                                <img src="../img/belum.png" className="flex w-[110px] h-full ml-[20px]"></img>
                            </div>
                        </div>
                    )}
                </div>
                
                <div className="flex flex-col bg-[#2f4550]/15 h-full w-3/5 ml-[10px] rounded-[20px] p-[50px] py-[55px] shadow-lg">
                    <p className="text-[25px] font-bold mb-[10px]">Ringkasan Bulan Ini</p>
                    <div className="flex">
                        <div className="h-full w-9/12 bg-[#f4f4f9] flex flex-row justify-between py-[30px] px-[50px] rounded-[20px]">
                            <div className="text-center">
                                <p className="font-bold">Hadir</p>
                                <p>9</p>
                            </div>
                            <div className="text-center">
                                <p className="font-bold">Telat</p>
                                <p>1</p>
                            </div>
                            <div className="text-center">
                                <p className="font-bold">Izin</p>
                                <p>2</p>
                            </div>
                            <div className="text-center">
                                <p className="font-bold">Alfa</p>
                                <p>0</p>
                            </div>
                        </div>
                        <div className="w-3/12 h-full bg-[#b8dbd9] flex-inline flex-col justify-between py-[30px] rounded-[20px] ml-[20px] text-center">
                            <p className="font-bold text-[#24252a]">Persentase Kehadiran</p>
                            <p>81%</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}