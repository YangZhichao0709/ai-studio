"use client";
import { supabase } from "@/lib/supabaseClient";
import React, { useState, useRef, useEffect } from "react";
import { ReactSketchCanvas, ReactSketchCanvasRef } from "react-sketch-canvas";
import { Upload, Wand2, Eraser, RotateCcw, Loader2, Undo2, Minus, Plus, X } from "lucide-react";

export default function InpaintPage() {
  const GEM_COST_PER_GEN = 5;
  const [image, setImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<any>(null); // ログインユーザー情報
  const [gems, setGems] = useState<number>(0);  // 現在のジェム残高
  
  // --- SD WebUI風のステート管理 ---
  const [isEraser, setIsEraser] = useState(false); // 消しゴムモードかどうか
  const [brushSize, setBrushSize] = useState(20);  // ブラシの太さ
  const [canvasSize, setCanvasSize] = useState({ width: "100%", height: "500px" });
  
  const canvasRef = useRef<ReactSketchCanvasRef>(null);

  useEffect(() => {
    const fetchUserAndGems = async () => {
        // 1. 現在のセッション（ログイン情報）を確認
        const { data: { session } } = await supabase.auth.getSession();
        
        if (session?.user) {
        setUser(session.user);
        
        // 2. profilesテーブルからこの人のジェム数を取ってくる
        const { data: profile } = await supabase
            .from('profiles')
            .select('gems')
            .eq('id', session.user.id)
            .single();
        
        if (profile) {
            setGems(profile.gems);
        }
        }
    };
    
    fetchUserAndGems();
    }, []);

  useEffect(() => {
    if (image) {
      const img = new Image();
      img.src = image;
      img.onload = () => {
        const maxWidth = 800;
        const ratio = Math.min(maxWidth / img.width, 600 / img.height);
        setCanvasSize({ width: `${img.width * ratio}px`, height: `${img.height * ratio}px` });
      };
    }
  }, [image]);

  // モード切替
  const toggleEraser = (mode: boolean) => {
    setIsEraser(mode);
    canvasRef.current?.eraseMode(mode);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (f) => { setImage(f.target?.result as string); setResult(null); };
      reader.readAsDataURL(file);
    }
  };

  // 編集中の画像を消す
  const handleResetImage = () => {
    setImage(null);
    setResult(null);
    setPrompt("");
    canvasRef.current?.clearCanvas();
  };

  const generateInpaint = async () => {
    // 0. 基本チェック（画像があるか）
    if (!image || !canvasRef.current) {
      alert("画像をアップロードしてください");
      return;
    }

    // 1. ログインチェック
    if (!user) {
      alert("ログインが必要です。右上のボタンからログインしてください。");
      // ここでログインモーダルを開く処理(setIsLoginModalOpen(true)など)を呼ぶのが理想的
      return;
    }

    // 2. ジェム残高チェック
    if (gems < GEM_COST_PER_GEN) {
      alert(`ジェムが足りません。1回の生成に ${GEM_COST_PER_GEN} Gems 必要です。（現在: ${gems} Gems）`);
      return;
    }

    setLoading(true);
    try {
      // 3. マスク画像の書き出し
      const mask = await canvasRef.current.exportImage("png");

      // 4. APIサーバー（Next.js API Route）へリクエスト送信
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          prompt, 
          image_base64: image, 
          mask_base64: mask 
        }),
      });

      if (!response.ok) {
        throw new Error("GPUサーバーとの通信に失敗しました");
      }

      const data = await response.json();

      // 5. 生成成功時の処理
      if (data.image) {
        setResult(data.image);

        // 6. ジェムの減算処理（SupabaseのDBを更新）
        const newGems = gems - GEM_COST_PER_GEN;
        const { error: updateError } = await supabase
          .from('profiles')
          .update({ gems: newGems })
          .eq('id', user.id);

        if (updateError) {
          console.error("Gem update error:", updateError);
          // DB更新に失敗しても、既に生成は完了しているのでユーザーには結果を見せる
          // ただし整合性のためにログを出しておく
        } else {
          // 7. 画面上のジェム表示を最新にする
          setGems(newGems);
        }
      } else {
        alert("画像の生成に失敗しました。プロンプトを変えて試してください。");
      }

    } catch (err) {
      console.error(err);
      alert("エラーが発生しました。接続を確認してください。");
    } finally {
      setLoading(false);
    }
    };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex flex-col lg:flex-row gap-12 items-start">
        
        <div className="flex-1 w-full space-y-6">
          <div className="flex justify-between items-center">
             <h2 className="text-2xl font-black text-slate-800 italic">1. 変えたい場所を塗る</h2>
             {/* --- 所持ジェム表示 --- */}
             {user && (
                 <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl shadow-sm border border-slate-100">
                 <span className="text-xs font-bold text-slate-400">YOUR GEMS</span>
                 <span className="text-xl font-black text-[#FF007F]">{gems}</span>
                 </div>
             )}
             {image && (
               <div className="flex items-center gap-4 bg-white px-4 py-2 rounded-2xl shadow-sm border border-slate-100">
                  <span className="text-xs font-bold text-slate-400">BRUSH SIZE</span>
                  <div className="flex items-center gap-3">
                    <button onClick={() => setBrushSize(Math.max(5, brushSize - 5))} className="p-1 hover:bg-slate-100 rounded"><Minus size={16}/></button>
                    <span className="font-bold text-[#FF007F] w-6 text-center">{brushSize}</span>
                    <button onClick={() => setBrushSize(Math.min(100, brushSize + 5))} className="p-1 hover:bg-slate-100 rounded"><Plus size={16}/></button>
                  </div>
               </div>
             )}
          </div>
          
          <div className="bg-slate-50 rounded-3xl p-4 border-2 border-slate-100 shadow-inner flex items-center justify-center min-h-[400px]">
            {!image ? (
              <label className="w-full h-64 flex flex-col items-center justify-center cursor-pointer border-4 border-dashed border-slate-200 rounded-3xl hover:bg-slate-100 transition-all">
                <Upload size={48} className="text-[#FF007F] mb-4" />
                <p className="font-bold text-slate-400">画像をアップロード(CLICK TO UPLOAD)</p>
                <input type="file" className="hidden" onChange={handleImageChange} accept="image/*" />
              </label>
            ) : (
              <div className="relative shadow-2xl overflow-hidden rounded-xl bg-black" style={canvasSize}>
                <ReactSketchCanvas
                  ref={canvasRef}
                  strokeWidth={brushSize}
                  strokeColor="rgba(255, 0, 127, 0.5)" // 蛍光ピンクの半透明！
                  canvasColor="transparent"
                  backgroundImage={image}
                  style={{ width: "100%", height: "100%" }}
                  exportWithBackgroundImage={false}
                />

                {/* 編集中の画像を消すボタン */}
                <button 
                    onClick={handleResetImage}
                    className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-red-500 text-white rounded-full backdrop-blur-md transition-all z-10"
                    title="画像を削除"
                >
                    <X size={20} />
                </button>
                
                {/* フローティングツールバー */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 flex gap-1 bg-white/90 backdrop-blur p-1.5 rounded-2xl shadow-2xl border border-white">
                  <ToolBtn active={!isEraser} onClick={() => toggleEraser(false)} icon={<Wand2 size={20}/>} label="Draw" />
                  <ToolBtn active={isEraser} onClick={() => toggleEraser(true)} icon={<Eraser size={20}/>} label="Erase" />
                  <div className="w-[1px] bg-slate-200 mx-1 self-stretch" />
                  <button onClick={() => canvasRef.current?.undo()} className="p-3 text-slate-400 hover:text-[#FF007F] transition-colors"><Undo2 size={20}/></button>
                  <button onClick={() => canvasRef.current?.clearCanvas()} className="p-3 text-slate-400 hover:text-red-500 transition-colors"><RotateCcw size={20}/></button>
                </div>
              </div>
            )}
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
            <textarea 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="何に書き換えますか？ (Describe what to generate...)" 
              className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-[#FF007F] outline-none min-h-[100px] transition-all"
            />
            <button 
              onClick={generateInpaint}
              disabled={loading || !image}
              className="btn-pink w-full py-5 flex items-center justify-center gap-3"
            >
              {loading ? <Loader2 className="animate-spin" /> : <Wand2 size={24} />}
              {GEM_COST_PER_GEN} Gemsで画像を生成 (Generate Image by {GEM_COST_PER_GEN} Gems)
            </button>
          </div>
        </div>

        <div className="flex-1 w-full space-y-6">
          <h2 className="text-2xl font-black text-slate-800 italic">2. 画像を出力</h2>
          <div className="bg-slate-900 rounded-3xl p-4 flex flex-col items-center justify-center min-h-[500px] shadow-2xl">
            {result ? (
              <img src={result} alt="Result" className="rounded-xl shadow-lg max-w-full h-auto" />
            ) : (
              <div className="text-center text-slate-600">
                <p className="italic">Waiting for generation...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ツールボタン用コンポーネント
function ToolBtn({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: any, label: string }) {
  return (
    <button 
      onClick={onClick} 
      className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold transition-all ${
        active 
          ? "bg-[#FF007F] text-white shadow-inner" 
          : "text-slate-400 hover:bg-slate-100"
      }`}
    >
      {icon}
      <span className="text-xs">{label}</span>
    </button>
  );
}