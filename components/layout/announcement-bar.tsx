export function AnnouncementBar() {
  const messages = [
    "• SOLO TRANSFERENCIA BANCARIA POR EL MOMENTO (PRÓXIMAMENTE WEBPAY Y MERCADOPAGO) •",
    "• ENVÍO GRATIS POR COMPRAS SOBRE $100.000 •",
    "• PACKAGING DE LUJO EN TODAS TUS ÓRDENES •"
  ];

  // We duplicate the exact same set of messages so the marquee can loop seamlessly
  // (Total 2 sets moving -50% to hide the first and restart smoothly)
  const marqueeContent = [...messages, ...messages];

  return (
    <div className="relative w-full h-8 flex items-center bg-black overflow-hidden border-b border-white/10 z-[60]">
      <div className="whitespace-nowrap flex w-max animate-marquee-slow md:animate-marquee">
        {marqueeContent.map((msg, idx) => (
          <span
            key={idx}
            className="text-[10px] uppercase tracking-[0.2em] font-medium text-[#C5A059] px-6 sm:px-12 inline-block"
          >
            {msg}
          </span>
        ))}
      </div>
    </div>
  );
}
