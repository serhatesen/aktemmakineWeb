'use client';

import { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';
import { Turnstile } from '@marsidev/react-turnstile';

interface FormData {
  adSoyad: string;
  telefon: string;
  email: string;
  firma?: string;
  mesaj?: string;
  urun?: string;
  website?: string; // Honeypot
}

interface QuoteFormProps {
  productName?: string;
}

export default function QuoteForm({ productName }: QuoteFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const turnstileRef = useRef<any>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setError(null);

    if (!turnstileToken) {
      setError('Lütfen güvenlik doğrulamasını tamamlayın.');
      setIsSubmitting(false);
      return;
    }

    // Honeypot check
    if (data.website) {
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch('/api/teklif', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...data,
          urun: productName || data.urun || 'Genel Talep',
          turnstileToken,
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        reset();
      } else {
        const result = await response.json();
        setError(result.error || 'Bir hata oluştu. Lütfen tekrar deneyin.');
      }
    } catch {
      setError('Sunucu hatası. Lütfen daha sonra tekrar deneyin.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-green-800 mb-2">Teşekkürler!</h3>
        <p className="text-green-700 mb-4">
          Talebiniz başarıyla alınmıştır. En kısa sürede size dönüş yapacağız.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="text-green-600 font-medium hover:underline"
        >
          Yeni talep oluştur
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Honeypot - hidden */}
      <input
        type="text"
        {...register('website')}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      {productName && (
        <input type="hidden" {...register('urun')} value={productName} />
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="adSoyad" className="block text-sm font-medium text-gray-700 mb-2">
            Ad Soyad *
          </label>
          <input
            {...register('adSoyad', { required: 'Ad soyad zorunludur' })}
            id="adSoyad"
            type="text"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition"
            placeholder="Adınız ve soyadınız"
          />
          {errors.adSoyad && (
            <p className="mt-1 text-sm text-red-500">{errors.adSoyad.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="telefon" className="block text-sm font-medium text-gray-700 mb-2">
            Telefon *
          </label>
          <input
            {...register('telefon', { required: 'Telefon zorunludur' })}
            id="telefon"
            type="tel"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition"
            placeholder="05XX XXX XX XX"
          />
          {errors.telefon && (
            <p className="mt-1 text-sm text-red-500">{errors.telefon.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
            E-posta *
          </label>
          <input
            {...register('email', {
              required: 'E-posta zorunludur',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Geçerli bir e-posta adresi girin',
              },
            })}
            id="email"
            type="email"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition"
            placeholder="ornek@email.com"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="firma" className="block text-sm font-medium text-gray-700 mb-2">
            Firma
          </label>
          <input
            {...register('firma')}
            id="firma"
            type="text"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition"
            placeholder="Firma adı (opsiyonel)"
          />
        </div>
      </div>

      {!productName && (
        <div>
          <label htmlFor="urun" className="block text-sm font-medium text-gray-700 mb-2">
            İlgilendiğiniz Ürün
          </label>
          <input
            {...register('urun')}
            id="urun"
            type="text"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition"
            placeholder="Ürün adı (opsiyonel)"
          />
        </div>
      )}

      <div>
        <label htmlFor="mesaj" className="block text-sm font-medium text-gray-700 mb-2">
          Mesajınız
        </label>
        <textarea
          {...register('mesaj')}
          id="mesaj"
          rows={4}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition"
          placeholder="Mesajınızı yazın..."
        />
      </div>

      {error && (
        <div className="flex items-center gap-2 text-red-600 bg-red-50 p-4 rounded-lg">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <p>{error}</p>
        </div>
      )}

      <Turnstile
        ref={turnstileRef}
        siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || ''}
        onSuccess={setTurnstileToken}
        onError={() => setTurnstileToken(null)}
      />

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-primary hover:bg-blue-600 text-white font-semibold py-4 px-8 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isSubmitting ? (
          <>
            <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Gönderiliyor...
          </>
        ) : (
          <>
            <Send className="w-5 h-5" />
            Teklif İste
          </>
        )}
      </button>

      <p className="text-xs text-gray-500 text-center">
        Formu göndererek KVKK aydınlatma metnini kabul etmiş olursunuz.
      </p>
    </form>
  );
}
