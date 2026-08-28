import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: 'Email inválido' }, { status: 400 });
    }

    if (resend) {
      try {
        await resend.emails.send({
          from: 'By Tamara Jewels <newsletter@bytamarajewels.com>',
          to: email,
          subject: 'Bienvenida a El Círculo | By Tamara Jewels',
          html: `
            <div style="background-color: #000000; color: #F5F5F0; padding: 60px 20px; font-family: 'Times New Roman', serif; text-align: center;">
              <h1 style="text-transform: uppercase; letter-spacing: 0.3em; font-weight: normal; margin-bottom: 40px; font-size: 24px;">El Círculo</h1>
              <p style="font-style: italic; font-size: 18px; margin-bottom: 20px;">Bienvenida a nuestra Selección VIP.</p>
              <div style="width: 40px; height: 1px; background-color: #D4AF37; margin: 30px auto;"></div>
              <p style="font-family: sans-serif; font-size: 12px; text-transform: uppercase; letter-spacing: 0.2em; line-height: 2; max-width: 400px; margin: 0 auto; color: rgba(245, 245, 240, 0.6);">
                Has sido incluida en nuestra lista exclusiva. Pronto recibirás noticias sobre nuestras piezas de autor, colecciones limitadas y eventos privados.
              </p>
              <p style="margin-top: 60px; font-size: 10px; letter-spacing: 0.4em; text-transform: uppercase; color: rgba(245, 245, 240, 0.3);">
                By Tamara Jewels
              </p>
            </div>
          `,
        });
      } catch (resendError) {
        console.error('Error enviando email con Resend:', resendError);
      }
    }

    return NextResponse.json({ success: true, message: 'Bienvenido a la Selección VIP' });
  } catch (error) {
    console.error('Newsletter API Error:', error);
    return NextResponse.json({ error: 'Error interno del servidor' }, { status: 500 });
  }
}
