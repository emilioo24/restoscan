import { NextResponse } from "next/server";
import QRCode from "qrcode";

export async function GET(
  request: Request,
  context: { params: Promise<{ table: string }> }
) {
  try {
    const { table } = await context.params;
    const url = `${process.env.NEXT_PUBLIC_URL}/menu/${table}`;

    const qrBuffer = await QRCode.toBuffer(url, {
      width: 500,
      margin: 2,
    });

    const uint8 = new Uint8Array(qrBuffer);

    return new NextResponse(uint8, {
      headers: {
        "Content-Type": "image/png",
        "Content-Disposition": `attachment; filename="mesa-${table}.png"`,
      },
    });
  } catch (error) {
    return NextResponse.json({ error: "Error generando QR" }, { status: 500 });
  }
}
