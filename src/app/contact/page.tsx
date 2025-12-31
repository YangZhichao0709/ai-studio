"use client";
import React, { useState } from "react";
import { Mail, Send } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-20">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-black text-[#FF007F] mb-4">CONTACT</h2>
        <p className="text-slate-500">サービスに関するご質問・ご要望はこちらからお送りください。</p>
      </div>

      {submitted ? (
        <div className="bg-green-50 border border-green-200 p-8 rounded-3xl text-center">
          <p className="text-green-600 font-bold text-xl mb-2">送信が完了しました</p>
          <p className="text-green-500">お問い合わせありがとうございます。内容を確認次第、順次回答いたします。</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">お名前</label>
              <input type="text" required className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-[#FF007F] outline-none transition-all" />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">メールアドレス</label>
              <input type="email" required className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-[#FF007F] outline-none transition-all" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">お問い合わせ内容</label>
            <textarea required rows={6} className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-[#FF007F] outline-none transition-all"></textarea>
          </div>
          <button type="submit" className="btn-pink w-full flex items-center justify-center gap-3">
            <Send size={20} /> メッセージを送信
          </button>
        </form>
      )}
    </div>
  );
}