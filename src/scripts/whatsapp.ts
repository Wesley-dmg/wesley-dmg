/** Lien wa.me avec message prérempli : seuls les chiffres du numéro sont gardés. */
export function whatsappUrl(number: string, message: string): string {
  const digits = number.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
