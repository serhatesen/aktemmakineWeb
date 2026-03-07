import { NextResponse } from 'next/server';
import { sendTeklifEmail } from '@/lib/email';
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL || '',
  token: process.env.UPSTASH_REDIS_REST_TOKEN || '',
});

const ratelimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(3, '1 m'),
});

async function verifyTurnstile(token: string) {
  const secretKey = process.env.TURNSTILE_SECRET_KEY;
  
  if (!secretKey) {
    console.error('TURNSTILE_SECRET_KEY not configured');
    return false;
  }

  const formData = new FormData();
  formData.append('secret', secretKey);
  formData.append('response', token);

  try {
    const result = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: formData,
    });
    const outcome = await result.json();
    return outcome.success;
  } catch (error) {
    console.error('Turnstile verification error:', error);
    return false;
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { urun, adSoyad, telefon, email, firma, mesaj, website, turnstileToken } = body;

    const ip = request.headers.get('x-forwarded-for') || 'unknown';
    
    const { success } = await ratelimit.limit(ip);
    if (!success) {
      return NextResponse.json(
        { error: 'Çok fazla istek. Lütfen 1 dakika sonra tekrar deneyin.' },
        { status: 429 }
      );
    }

    // Honeypot check - spam koruması
    if (website) {
      return NextResponse.json(
        { error: 'Spam detected' },
        { status: 400 }
      );
    }

    // Turnstile check
    if (!turnstileToken) {
      return NextResponse.json(
        { error: 'Güvenlik doğrulaması gerekli' },
        { status: 400 }
      );
    }

    const isValidToken = await verifyTurnstile(turnstileToken);
    if (!isValidToken) {
      return NextResponse.json(
        { error: 'Güvenlik doğrulaması başarısız. Lütfen tekrar deneyin.' },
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
    const emailResult = await sendTeklifEmail({
      urun,
      adSoyad,
      telefon,
      email,
      firma,
      mesaj,
    });

    if (!emailResult.success) {
      return NextResponse.json(
        { error: emailResult.error || 'E-posta gönderilemedi' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Teklif API error:', error);
    return NextResponse.json(
      { error: 'Sunucu hatası. Lütfen daha sonra tekrar deneyin.' },
      { status: 500 }
    );
  }
}
