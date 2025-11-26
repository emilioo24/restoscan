import { NextResponse } from "next/server";
import QRCode from "qrcode";
import sharp from "sharp";

export async function GET(
  request: Request,
  context: { params: Promise<{ table: string }> }
) {
  try {
    const { table } = await context.params;
    const url = `${process.env.NEXT_PUBLIC_URL}/menu/${table}`;

    // Generar el QR como buffer
    const qrBuffer = await QRCode.toBuffer(url, {
      width: 500,
      margin: 2,
    });

    // 🔹 Crear una imagen de texto arriba
    const header = Buffer.from(`
      <svg width="500" height="80">
        <text x="50%" y="50%" font-size="40" text-anchor="middle" fill="black" font-family="Arial">
          RestoScan
        </text>
      </svg>
    `);

    // 🔹 Crear una imagen de texto abajo
    const footer = Buffer.from(`
      <svg width="500" height="80">
        <text x="50%" y="50%" font-size="50" text-anchor="middle" fill="black" font-family="Arial">
          Mesa ${table}
        </text>
      </svg>
    `);

    // 🔹 Unir: header → QR → footer
    const finalImage = await sharp({
      create: {
        width: 500,
        height: 660,
        channels: 4,
        background: "#ffffff",
      },
    })
      .composite([
        { input: header, top: 0, left: 0 },
        { input: qrBuffer, top: 80, left: 0 },
        { input: footer, top: 580, left: 0 },
      ])
      .png()
      .toBuffer();

    const uint8 = new Uint8Array(finalImage);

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
