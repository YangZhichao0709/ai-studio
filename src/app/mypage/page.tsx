import Link from "next/link";
import { Gem, PlusCircle } from "lucide-react";

export default function MyPage() {
  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Profile */}
        <section className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex justify-between items-center">
          <div>
            <h2 className="text-slate-400 font-bold text-sm uppercase">User Name</h2>
            <p className="text-3xl font-black">Guest User</p>
          </div>
          <div className="flex items-center gap-3 bg-[#FF007F]/10 px-6 py-3 rounded-2xl border border-[#FF007F]/30">
            <Gem className="text-[#FF007F]" />
            <span className="text-2xl font-black text-[#FF007F]">100</span>
          </div>
        </section>

        {/* Pricing / Gems */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-3xl border-2 border-slate-200">
            <h3 className="text-xl font-bold mb-4">通常チャージ</h3>
            <p className="text-4xl font-black mb-1">¥500</p>
            <p className="text-slate-500 mb-6 font-bold text-sm">10 Gems</p>
            <button className="w-full py-3 border-2 border-[#FF007F] text-[#FF007F] font-bold rounded-xl">購入する</button>
          </div>

          {/* お得プラン */}
          <div className="bg-white p-6 rounded-3xl border-4 border-[#FF007F] relative shadow-xl transform scale-105">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#FF007F] text-white px-4 py-1 rounded-full text-xs font-black uppercase">Most Popular</div>
            <h3 className="text-xl font-bold mb-4">お得パック</h3>
            <p className="text-4xl font-black mb-1 text-[#FF007F]">¥1,300</p>
            <p className="text-slate-500 mb-6 font-bold text-sm">50 Gems <span className="text-[#FF007F] ml-2">(+15枚お得!)</span></p>
            <button className="w-full btn-pink py-3">購入する</button>
          </div>
        </section>

        {/* Gallery placeholder */}
        <section>
          <h3 className="text-2xl font-black mb-6 italic text-[#FF007F]">My Gallery</h3>
          <div className="grid grid-cols-3 gap-2 italic text-slate-300">
            {[1,2,3,4,5,6].map(i => <div key={i} className="aspect-square bg-slate-200 rounded-lg flex items-center justify-center">No Image</div>)}
          </div>
        </section>
      </div>
    </div>
  );
}