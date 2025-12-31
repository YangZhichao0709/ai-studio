import { ShieldAlert } from "lucide-react";

export default function DisclaimerPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <div className="flex items-center gap-4 mb-8">
        <ShieldAlert size={40} className="text-[#FF007F]" />
        <h2 className="text-4xl font-black text-slate-800 italic">免責事項</h2>
      </div>

      <div className="prose prose-slate max-w-none bg-white p-10 rounded-3xl shadow-sm border border-slate-100 space-y-8 text-slate-600 leading-relaxed">
        
        <section>
          <h3 className="text-xl font-bold text-slate-800 border-l-4 border-[#FF007F] pl-4 mb-4">1. サービスの提供について</h3>
          <p>
            AI Studio（以下、「当サービス」といいます）は、最新のAI技術を用いた画像編集機能を提供しますが、その正確性、完全性、または特定の目的への適合性について、明示的にも黙示的にもいかなる保証も行いません。当サービスは予告なしに内容の変更、停止、または終了することがあります。
          </p>
        </section>

        <section>
          <h3 className="text-xl font-bold text-slate-800 border-l-4 border-[#FF007F] pl-4 mb-4">2. ユーザーの自己責任</h3>
          <p>
            当サービスを利用して行われる画像のアップロード、編集、生成、および保存に関する全ての行為は、ユーザー自身の責任において行われるものとします。ユーザーが生成したコンテンツ（以下、「生成物」）に起因して発生した第三者との紛争、権利侵害、または不利益について、当サービスは一切の責任を負いません。
          </p>
        </section>

        <section>
          <h3 className="text-xl font-bold text-slate-800 border-l-4 border-[#FF007F] pl-4 mb-4">3. 生成物に関する権利と責任</h3>
          <p>
            当サービスを利用して生成された画像の著作権および使用権の所在については、各国の法令およびモデル提供元（Stable Diffusion等）のライセンス規定に従うものとします。公序良俗に反する内容、他者の権利を侵害する内容、または違法性のある画像の生成を固く禁じます。これらに違反した結果生じるいかなる不利益についても、当サービスは一切関与いたしません。
          </p>
        </section>

        <section>
          <h3 className="text-xl font-bold text-slate-800 border-l-4 border-[#FF007F] pl-4 mb-4">4. 損害賠償の制限</h3>
          <p>
            当サービスの利用に関連して、ユーザーまたは第三者に生じた直接的、間接的、付随的、結果的、または特別な損害（サーバーの停止によるデータの消失、生成の失敗、経済的損失などを含みますがこれらに限定されません）について、当サービスは一切の責任を負わないものとします。
          </p>
        </section>

        <section>
          <h3 className="text-xl font-bold text-slate-800 border-l-4 border-[#FF007F] pl-4 mb-4">5. 外部連携について</h3>
          <p>
            当サービスはRunPod、Supabase、Stripe等の外部プラットフォームを利用しています。これらの外部サービスの不具合や仕様変更に起因する問題について、当サービスは責任を負いかねます。
          </p>
        </section>

        <div className="pt-8 border-t border-slate-100 text-sm text-slate-400">
          制定日：2024年12月15日
        </div>
      </div>
    </div>
  );
}