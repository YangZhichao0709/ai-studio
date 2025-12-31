import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const runpodUrl = process.env.RUNPOD_GPU_URL;

    if (!runpodUrl) {
      return NextResponse.json({ error: "GPUサーバーが設定されていません" }, { status: 500 });
    }

    // RunPodへリクエストを転送
    const response = await fetch(`${runpodUrl.replace(/\/$/, "")}/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      return NextResponse.json({ error: "GPU側でエラーが発生しました" }, { status: response.status });
    }

    const data = await response.json();
    return NextResponse.json(data);

  } catch (error) {
    console.error("API Route Error:", error);
    return NextResponse.json({ error: "サーバー間通信に失敗しました" }, { status: 500 });
  }
}