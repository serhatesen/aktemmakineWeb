import { NextResponse } from 'next/server';
import { sendTeklifEmail } from '@/lib/email';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { urun, adSoyad, telefon, email, firma, mesaj, website } = body;

    // Honeypot check - spam koruması
    if (website) {
      return NextResponse.json(
        { error: 'Spam detected' },
        { status: 400 }
      );
    }

    // Validation
    if (!urun || !adSoyad || !telefon || !email) {
      return NextResponse.json(
        { error: 'Zorunlu alanlar doldurulmalıdır' },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Geçerli bir e-posta adresi girin' },
        { status: 400 }
      );
    }

    // Send email
    await sendTeklifEmail({
      urun,
      adSoyad,
      telefon,
      email,
      firma,
      mesaj,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Teklif API error:', error);
    return NextResponse.json(
      { error: 'Sunucu hatası. Lütfen daha sonra tekrar deneyin.' },
      { status: 500 }
    );
  }
}
