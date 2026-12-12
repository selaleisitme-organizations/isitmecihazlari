// How to reach the clinic, in one place for the top bar, the footer, the mobile contact bar and the home page.
// Phone, address and map link come from the BUSINESS record search engines read, so the two can never disagree.
import { BUSINESS } from "./seo/pages";

export const PHONE_DISPLAY = "0532 275 24 14";
export const PHONE_LINK = `tel:${BUSINESS.telephone}`;
export const EMAILS = ["selaleisitme@gmail.com", "selalealagas@hotmail.com"];
export const MAPS_URL = BUSINESS.hasMap;

// Kept in Turkish in every language: it is what visitors type into a map or show a taxi driver.
const { streetAddress, addressLocality, addressRegion } = BUSINESS.address;
export const ADDRESS = `${streetAddress}, ${addressLocality} / ${addressRegion}`;

export function whatsappLink(message) {
  return `https://api.whatsapp.com/send?phone=${BUSINESS.telephone.slice(1)}&text=${encodeURIComponent(message)}`;
}
