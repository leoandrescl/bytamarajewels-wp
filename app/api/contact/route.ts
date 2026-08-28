import { Resend } from 'resend';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Por favor, completa todos los campos.' },
        { status: 400 }
      );
    }

    if (!process.env.RESEND_API_KEY) {
      console.warn('RESEND_API_KEY no configurada; mensaje de contacto no enviado.');
      return NextResponse.json({ success: true, message: 'Mensaje recibido' });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const { data, error } = await resend.emails.send({
      from: 'By Tamara Jewels <onboarding@resend.dev>',
      to: ['leoandrescl@gmail.com'],
      subject: `Nuevo Mensaje de Contacto: ${name}`,
      html: `
        <div style="font-family: serif; color: #0A0A0A; max-width: 600px; margin: 0 auto; padding: 40px; border: 1px solid #F5F2EB;">
          <h1 style="font-size: 24px; tracking-tight: -0.02em; border-bottom: 2px solid #D4AF37; padding-bottom: 20px;">By Tamara Jewels</h1>
          <p style="font-size: 16px; margin-top: 30px;"><strong>Nombre:</strong> ${name}</p>
          <p style="font-size: 16px;"><strong>Email:</strong> ${email}</p>
          <div style="margin-top: 30px; line-height: 1.6;">
            <p><strong>Mensaje:</strong></p>
            <p>${message}</p>
          </div>
          <p style="font-size: 10px; color: #999; margin-top: 50px; text-transform: uppercase; letter-spacing: 0.1em;">© 2026 By Tamara Jewels | Contacto Boutique</p>
        </div>
      `,
    });

    if (error) {
      console.error('Resend error:', error);
      return NextResponse.json({ error }, { status: 500 });
    }

    return NextResponse.json({ data });
  } catch (error) {
    console.error('Contact API error:', error);
    return NextResponse.json({ error: 'Error al enviar el mensaje' }, { status: 500 });
  }
}
