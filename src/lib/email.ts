import { Resend } from 'resend';

const EMAIL_FROM = process.env.EMAIL_FROM || 'noreply@aktemmakine.com';
const EMAIL_TO = process.env.EMAIL_TO || 'satis@aktemmakine.com';

function getResend(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new Resend(apiKey);
}

export function isEmailConfigured(): boolean {
  return !!process.env.RESEND_API_KEY;
}

export interface TeklifEmailData {
  urun: string;
  adSoyad: string;
  telefon: string;
  email: string;
  firma?: string;
  mesaj?: string;
}

export async function sendTeklifEmail(data: TeklifEmailData): Promise<{ success: boolean; error?: string }> {
  const resend = getResend();
  
  if (!resend) {
    return { success: false, error: 'E-posta servisi yapılandırılmamış. Lütfen daha sonra tekrar deneyin veya WhatsApp üzerinden iletişime geçin.' };
  }

  const textContent = `
Ürün: ${data.urun}
Ad Soyad: ${data.adSoyad}
Telefon: ${data.telefon}
E-posta: ${data.email}
Firma: ${data.firma || '-'}
Mesaj: ${data.mesaj || '-'}
  `.trim();

  const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    h2 { color: #0B5ED7; border-bottom: 2px solid #0B5ED7; padding-bottom: 10px; }
    table { width: 100%; border-collapse: collapse; }
    th, td { padding: 12px; text-align: left; border-bottom: 1px solid #eee; }
    th { background-color: #f5f7fa; width: 30%; }
    .footer { margin-top: 20px; padding-top: 20px; border-top: 1px solid #eee; font-size: 12px; color: #888; }
  </style>
</head>
<body>
  <div class="container">
    <h2>📧 WEB SİTESİ TEKLİF TALEBİ</h2>
    <table>
      <tr>
        <th>Ürün</th>
        <td>${data.urun}</td>
      </tr>
      <tr>
        <th>Ad Soyad</th>
        <td>${data.adSoyad}</td>
      </tr>
      <tr>
        <th>Telefon</th>
        <td>${data.telefon}</td>
      </tr>
      <tr>
        <th>E-posta</th>
        <td>${data.email}</td>
      </tr>
      <tr>
        <th>Firma</th>
        <td>${data.firma || '-'}</td>
      </tr>
      <tr>
        <th>Mesaj</th>
        <td>${data.mesaj || '-'}</td>
      </tr>
    </table>
    <div class="footer">
      Bu mail Aktem Makine web sitesinden otomatik olarak gönderilmiştir.
    </div>
  </div>
</body>
</html>
  `.trim();

  try {
    await resend.emails.send({
      from: EMAIL_FROM,
      to: EMAIL_TO,
      subject: `WEB SİTESİ TEKLİF TALEBİ – ${data.urun}`,
      text: textContent,
      html: htmlContent,
    });
    return { success: true };
  } catch (error) {
    console.error('Email send error:', error);
    return { success: false, error: 'E-posta gönderilirken bir hata oluştu. Lütfen WhatsApp üzerinden iletişime geçin.' };
  }
}
