import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: Number(process.env.EMAIL_PORT) || 465,
  secure: true,
  auth: {
    user: process.env.EMAIL_USER || '',
    pass: process.env.EMAIL_PASS || '',
  },
});

export interface TeklifEmailData {
  urun: string;
  adSoyad: string;
  telefon: string;
  email: string;
  firma?: string;
  mesaj?: string;
}

export async function sendTeklifEmail(data: TeklifEmailData) {
  const mailOptions = {
    from: process.env.EMAIL_USER || 'satis@aktemmakine.com',
    to: 'satis@aktemmakine.com',
    subject: `WEB SİTESİ TEKLİF TALEBİ – ${data.urun}`,
    text: `
Ürün: ${data.urun}
Ad Soyad: ${data.adSoyad}
Telefon: ${data.telefon}
E-posta: ${data.email}
Firma: ${data.firma || '-'}
Mesaj: ${data.mesaj || '-'}
    `.trim(),
    html: `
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
    `.trim(),
  };

  return transporter.sendMail(mailOptions);
}
