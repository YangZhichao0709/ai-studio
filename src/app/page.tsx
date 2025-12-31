import Link from "next/link";
import { ArrowRight, Sparkles, Zap, Shield } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="py-24 px-6 text-center bg-gradient-to-b from-white to-pink-50">
        <h2 className="text-6xl md:text-8xl font-black text-[#FF007F] mb-8 italic animate-pulse">
          Paint your Reality.
        </h2>
        <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto font-medium">
          画像をなぞるだけで、AIがあなたの想像を具現化します。
          最先端のSD Inpaintを、今すぐあなたの手元に。
        </p>
        <Link href="/sdinpaint" className="btn-pink text-2xl py-5 px-12 inline-flex items-center gap-3">
          無料で試してみる <ArrowRight size={28} />
        </Link>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto py-24 px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
        <FeatureCard icon={<Sparkles className="text-[#FF007F]" />} title="高精度AI" desc="最新のStable Diffusionモデルを採用し、驚くほど自然な書き換えを実現。" />
        <FeatureCard icon={<Zap className="text-[#FF007F]" />} title="超速生成" desc="RunPod GPUサーバーにより、数秒で結果をお届けします。" />
        <FeatureCard icon={<Shield className="text-[#FF007F]" />} title="安全な管理" desc="生成された画像はマイページで安全に管理・保存されます。" />
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: any, title: string, desc: string }) {
  return (
    <div className="p-8 bg-white rounded-3xl border border-slate-100 hover:shadow-xl transition-shadow">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}