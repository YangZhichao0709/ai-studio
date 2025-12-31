import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { User, Mail, ShieldCheck, Instagram } from "lucide-react";

export const metadata: Metadata = {
  title: "AI Studio | 次世代のAI画像編集",
  description: "SD Inpaintで理想の画像を生成",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="flex flex-col min-h-screen antialiased">
        {/* --- 共通ナビゲーション --- */}
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
            <Link href="/" className="text-2xl font-black text-[#FF007F] tracking-tighter">
              AI Studio
            </Link>
            <div className="flex items-center gap-6">
              <Link href="/sdinpaint" className="text-sm font-bold text-slate-600 hover:text-[#FF007F] transition-colors">
                作成
              </Link>
              <Link href="/mypage" className="flex items-center gap-2 px-4 py-2 border-2 border-[#FF007F] rounded-full text-[#FF007F] font-bold hover:bg-[#FF007F] hover:text-white transition-all text-sm">
                <User size={18} />
                マイページ
              </Link>
            </div>
          </div>
        </nav>

        {/* --- メインコンテンツ --- */}
        <main className="flex-grow">
          {children}
        </main>

        {/* --- 本格的なフッター --- */}
        <footer className="bg-slate-900 text-white pt-16 pb-8">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-slate-800 pb-12">
            <div>
              <h3 className="text-2xl font-black text-[#FF007F] mb-4">AI Studio</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                最新の生成AI技術を用いて、誰もがクリエイティビティを発揮できる世界を目指しています。
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6">サービス</h4>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><Link href="/sdinpaint" className="hover:text-white">SD Inpaint</Link></li>
                <li><Link href="/mypage" className="hover:text-white">ジェムの購入</Link></li>
                <li><p className="opacity-50">Video Creator (Soon)</p></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">サポート & 法的情報</h4>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><Link href="/contact" className="hover:text-white transition-colors">お問い合わせ</Link></li>
                <li><Link href="/disclaimer" className="hover:text-white transition-colors">免責事項・利用規約</Link></li>
                <li className="flex items-center gap-2"><Instagram size={16} /><Link href="#" className="hover:text-white">公式SNS</Link></li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-6 pt-8 text-center text-slate-500 text-xs">
            © 2024 AI Studio. All Rights Reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}