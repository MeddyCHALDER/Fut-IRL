import { NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";
cloudinary.config({ secure: true });

export async function GET() {
  try {
    const res = await cloudinary.api.ping(); // nécessite des creds Admin
    return NextResponse.json(res);
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
