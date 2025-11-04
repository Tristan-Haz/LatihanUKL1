import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-row">
      <div className="w-1/2 flex flex-col justify-center items-center">
        <div className="">
          <p className="text-[55px] my-[-25px] font-bold text-[#24252a]">Presensi</p>
          <p className="text-[100px] my-[-50px] font-black text-[#2f4550]">MOKLET</p>
        </div>
      </div>
      <div className="w-1/2 flex justify-center items-center h-screen">
        <div className="flex flex-col h-[400px] w-[500px] bg-[#2f4550]/15 rounded-[60px] justify-center item-center p-[50px] shadow-lg">
          <p className="font-black text-[30px] self-center mb-[10px] text-[#24252a]">Login</p>
          <div className="mb-[10px]">
            <p className="font-semibold text-[20px] text-[#24252a]">Username</p>
            <input className="border bg-[#2f4550]/15 border-[#24252a]/80 w-full px-[5px] py-[2px] rounded-[5px]"></input>
          </div>
          <div className="mb-[20px]">
            <p className="font-semibold text-[20px] text-[#24252a]">Password</p>
            <input className="border border-[#24252a]/80 bg-[#2f4550]/15 w-full px-[5px] py-[2px] rounded-[5px]"></input>
          </div>
          <Link href="/verifikasi">
            <button className="w-full border py-[5px] text-[20px] font-bold text-[#f4f4f9] bg-[#2f4550] rounded-[5px]">Log In</button>
          </Link>
        </div>
      </div>

    </div>
  );
}
