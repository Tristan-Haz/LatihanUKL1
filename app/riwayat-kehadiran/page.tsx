import Link from "next/link"

export default function Home() {
    return (
        <div className="px-[100px] py-[50px]">
            <Link href={"/dashboard"} className="font-semibold">&lt; Kembali ke Dashboard</Link>
            <div className="rounded-[50px] mt-[13px]">
                <div className="overflow-hidden rounded-2xl shadow-lg border border-gray-300">
                    <table className="min-w-full">
                        <thead>
                            <tr className="bg-[#b8dbd9]">
                                <th className="font-bold text-[24px] text-[#24252a] px-6 py-4 border-b border-gray-300 text-left">Tanggal</th>
                                <th className="font-bold text-[24px] text-[#24252a] px-6 py-4 border-b border-gray-300 text-left">Kehadiran</th>
                                <th className="font-bold text-[24px] text-[#24252a] px-6 py-4 border-b border-gray-300 text-left">Catatan</th>
                            </tr>
                        </thead>
                        <tbody className="bg-gray-50">

                            <tr className="text-[18px] hover:bg-gray-200/50 transition">
                                <td className="px-6 py-4 border-b font-medium">Rabu, 15 November 2025</td>
                                <td className="px-6 py-4 border-b font-medium text-green-700">Hadir</td>
                                <td className="px-6 py-4 border-b font-medium">Tepat Waktu</td>
                            </tr>

                            <tr className="text-[18px] hover:bg-gray-200/50 transition">
                                <td className="px-6 py-4 border-b font-medium">Selasa, 14 November 2025</td>
                                <td className="px-6 py-4 border-b font-medium text-green-700">Hadir</td>
                                <td className="px-6 py-4 border-b font-medium">Tepat Waktu</td>
                            </tr>

                            <tr className="text-[18px] hover:bg-gray-200/50 transition">
                                <td className="px-6 py-4 border-b font-medium">Senin, 13 November 2025</td>
                                <td className="px-6 py-4 border-b font-medium text-yellow-700">Izin</td>
                                <td className="px-6 py-4 border-b font-medium">Acara Keluarga</td>
                            </tr>

                            <tr className="text-[18px] hover:bg-gray-200/50 transition">
                                <td className="px-6 py-4 border-b font-medium">Jum'at, 10 November 2025</td>
                                <td className="px-6 py-4 border-b font-medium text-green-700">Hadir</td>
                                <td className="px-6 py-4 border-b font-medium">Tepat Waktu</td>
                            </tr>

                            <tr className="text-[18px] hover:bg-gray-200/50 transition">
                                <td className="px-6 py-4 border-b font-medium">Kamis, 9 November 2025</td>
                                <td className="px-6 py-4 border-b font-medium text-green-700">Hadir</td>
                                <td className="px-6 py-4 border-b font-medium">Tepat Waktu</td>
                            </tr>

                            <tr className="text-[18px] hover:bg-gray-200/50 transition">
                                <td className="px-6 py-4 border-b font-medium">Rabu, 8 November 2025</td>
                                <td className="px-6 py-4 border-b font-medium text-green-700">Hadir</td>
                                <td className="px-6 py-4 border-b font-medium">Tepat Waktu</td>
                            </tr>

                            <tr className="text-[18px] hover:bg-gray-200/50 transition">
                                <td className="px-6 py-4 border-b font-medium">Selasa, 7 November 2025</td>
                                <td className="px-6 py-4 border-b font-medium text-green-700">Hadir</td>
                                <td className="px-6 py-4 border-b font-medium">Tepat Waktu</td>
                            </tr>

                            <tr className="text-[18px] hover:bg-gray-200/50 transition">
                                <td className="px-6 py-4 border-b font-medium">Senin, 6 November 2025</td>
                                <td className="px-6 py-4 border-b font-medium text-green-700">Hadir</td>
                                <td className="px-6 py-4 border-b font-medium">Tepat Waktu</td>
                            </tr>

                            <tr className="text-[18px] hover:bg-gray-200/50 transition">
                                <td className="px-6 py-4 border-b font-medium">Jum'at, 3 November 2025</td>
                                <td className="px-6 py-4 border-b font-medium text-green-700">Hadir</td>
                                <td className="px-6 py-4 border-b font-medium">Tepat Waktu</td>
                            </tr>

                            <tr className="text-[18px] hover:bg-gray-200/50 transition">
                                <td className="px-6 py-4 border-b font-medium">Kamis, 2 November 2025</td>
                                <td className="px-6 py-4 border-b font-medium text-yellow-700">Izin</td>
                                <td className="px-6 py-4 border-b font-medium">Sakit</td>
                            </tr>

                            <tr className="text-[18px] hover:bg-gray-200/50 transition">
                                <td className="px-6 py-4 border-b font-medium">Rabu, 1 November 2025</td>
                                <td className="px-6 py-4 border-b font-medium text-green-700">Hadir</td>
                                <td className="px-6 py-4 border-b font-medium">Tepat Waktu</td>
                            </tr>

                        </tbody>

                    </table>
                </div>
            </div>
        </div>
    )
}