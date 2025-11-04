import { ReactNode } from "react"
import Link from "next/link";

type navbarProps = {
    children: ReactNode;
    title: String;
};

export default function Navbar({ children, title }: navbarProps) {
    return (
        <div>
            <div className="flex flex-row items-center bg-[#24252a] w-full h-[90px] py-[30px] px-[90px] justify-between">
                <div className="text-[#b8dbd9] text-[25px] font-black">
                    {title}
                </div>
                <div className="flex flex-row justify-between items-center">
                    <Link href="/dashboard" className="text-[#f4f4f9] mx-[5px] p-[10px] rounded-[10px] font-semibold hover:text-[#24252a] hover:bg-[#b8dbd9] transition">
                        Dashboard
                    </Link>
                    <Link href="/riwayat-kehadiran" className="text-[#f4f4f9] mx-[5px] p-[10px] rounded-[10px] font-semibold hover:text-[#24252a] hover:bg-[#b8dbd9] transition">
                        Riwayat Kehadiran
                    </Link>
                    <div className="bg-[#b8dbd9] rounded-[10px] text-[#f4f4f9] mr-[5px] p-[10px] font-semibold flex flex-row items-center">
                        <img src={"../img/profile.png"} className="w-[50px] h-[50px] mx-[5px]"></img>
                        <div>
                            <p className="text-[15px] text-[#24252a]">Muhammad Tristan Haziq</p>
                            <p className="text-[15px] text-[#24252a]">XI RPL 5</p>
                        </div>
                        <Link href={"/"}>
                            <div>
                                <img src={"../img/logoutb.png"} className="w-[20px] h-[20px] ml-[12px]" alt="Log Out"></img>
                            </div>
                        </Link>
                    </div>
                </div>
            </div>
            {children}
        </div>
    )
}