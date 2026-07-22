// Central place for the business WhatsApp number so it only needs updating once.
// Number taken from the completed information form (+27 60 957 1894).
export const WHATSAPP_NUMBER = "27609571894";

export function buildWhatsAppLink(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}

export function buildOrderMessage({
  personalPacks,
  sponsoredPacks,
}: {
  personalPacks: number;
  sponsoredPacks: number;
}): string {
  const lines = ["Hi Eco-Blithe! I'd like to place an order via your website:"];

  if (personalPacks > 0) {
    lines.push(`• ${personalPacks} reusable pad pack(s) for myself`);
  }
  if (sponsoredPacks > 0) {
    lines.push(
      `• ${sponsoredPacks} sponsored pack(s) for a girl who can't afford them`
    );
  }
  const total = (personalPacks + sponsoredPacks) * 60;
  lines.push(`Estimated total: R${total}`);
  lines.push("Please confirm availability and how to complete payment.");

  return lines.join("\n");
}
