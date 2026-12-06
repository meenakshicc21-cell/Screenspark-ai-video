import { experimental_generateVideo as generateVideo } from "ai";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 300;

export async function POST(req: NextRequest) {
  try {
    if (!process.env.AI_GATEWAY_API_KEY) {
      return NextResponse.json({error:"The video engine is not connected yet. Add AI_GATEWAY_API_KEY in your deployment's Environment Variables."},{status:503});
    }
    const form = await req.formData();
    const image = form.get("image");
    const prompt = String(form.get("prompt") || "").trim();
    const duration = Number(form.get("duration") || 5);
    const aspectRatio = String(form.get("aspectRatio") || "16:9");
    const generateAudio = String(form.get("generateAudio") || "true") === "true";
    if (!(image instanceof File)) return NextResponse.json({error:"Upload a PNG or JPG image."},{status:400});
    if (!["image/png","image/jpeg"].includes(image.type) || image.size > 10*1024*1024) return NextResponse.json({error:"Use a PNG or JPG image up to 10 MB."},{status:400});
    if (!prompt || prompt.length > 2500) return NextResponse.json({error:"Enter a motion prompt of up to 2,500 characters."},{status:400});
    if (![5,10].includes(duration)) return NextResponse.json({error:"Choose a 5- or 10-second clip."},{status:400});
    if (!["16:9","9:16","1:1"].includes(aspectRatio)) return NextResponse.json({error:"Unsupported aspect ratio."},{status:400});

    const bytes = Buffer.from(await image.arrayBuffer());
    const result = await generateVideo({
      model: "klingai/kling-v2.6-i2v",
      prompt: { image: bytes, text: prompt },
      duration: duration as 5 | 10,
      aspectRatio,
      generateAudio
    });
    const output = result.videos?.[0]?.uint8Array;
    if (!output) return NextResponse.json({error:"The provider returned no video. Please try again."},{status:502});
    return NextResponse.json({
      video: Buffer.from(output).toString("base64"),
      note: "Generated with Kling v2.6 through Vercel AI Gateway. Provider charges apply."
    });
  } catch (error) {
    console.error("SceneSpark generation error:", error);
    return NextResponse.json({error:"Video generation failed. Check your API key, account balance, image and provider availability, then try again."},{status:500});
  }
}
