const WHATSAPP_NUMBER = "243816299060";
export const REGISTRATION_FORM_URL = "https://9adfinqzv1.zite.so/";

function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_STAND_URL = whatsappUrl(
  "Bonjour, je souhaite réserver un stand au Grand Marché des Soldes RDC.",
);

export const WHATSAPP_PARTNER_URL = whatsappUrl(
  "Bonjour, je souhaite recevoir les informations pour devenir partenaire du Grand Marché des Soldes RDC.",
);

export const WHATSAPP_EVENT_URL = whatsappUrl(
  "Bonjour, je souhaite recevoir des informations sur le Grand Marché des Soldes RDC.",
);
