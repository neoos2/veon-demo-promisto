// Facts for the homepage. Source: veon/client.json (ids in comments). Nothing here is invented.
export const contacts = {
  phone: "+380677091010", // company.contacts.phones
  phoneText: "+380 67 709 10 10",
  email: "sale@promisto.org", // company.contacts.emails
  telegram: "https://telegram.me/promisto", // I-013 evidence
  viber: "viber://chat?number=380677091010", // company.contacts.messengers
  whatsapp: "https://wa.me/380677091010", // I-013 evidence
  address: "Київська обл., с. Перемога, вул. Богдана Хмельницького, 3", // company.contacts.addresses
  addressShort: "с. Перемога, вул. Богдана Хмельницького, 3",
  map: "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Київська область, с. Перемога, вул. Богдана Хмельницького, 3"),
  hours: "Відділ продажу працює щодня. На показ — за попереднім записом.", // B-F014
} as const;

export const socials = [ // socials[] — all confirmed
  { name: "Instagram", href: "https://www.instagram.com/promisto.brovary/" },
  { name: "Facebook", href: "https://www.facebook.com/promisto.brovary" },
  { name: "TikTok", href: "https://www.tiktok.com/@promisto.brovary" },
  { name: "YouTube", href: "https://www.youtube.com/@Prodevelopmentbud" },
] as const;

export const anchors = [ // ux/demo-home.md §6
  { href: "#homes", label: "Житло" },
  { href: "#location", label: "Розташування" },
  { href: "#town", label: "Містечко" },
  { href: "#progress", label: "Генплан і черги" },
  { href: "#buy", label: "Як купити" },
  { href: "#visit", label: "Контакти" },
] as const;

export const futurePages = [ // B-F015, ux/demo-home.md §4
  "Сітіхаус 55 м²",
  "Сітіхаус 77 м²",
  "Апартаменти",
  "Комерційні приміщення",
  "Генплан",
  "Хід будівництва",
  "Ремонт від забудовника",
  "Документи",
  "Про містечко",
  "Галерея",
  "Блог",
] as const;

export const NOTE = "Розділ у розробці";

// Room partitions: widths ∝ area (m2). Areas from the lead's brief (sums match C-004/C-005 floor totals);
// only areas present in veon/client.json are printed (`shown`).
export type Room = { name: string; m2: number; shown?: string };
export type Floor = { name: string; area: string; rooms: Room[] };
export type Home = {
  id: string; tab: string; figure: string; title: string; total: string;
  firstFloorM2: number; price: string; priceNote?: string; floors: Floor[]; future: string;
};

export const homes: Home[] = [
  {
    id: "h55", tab: "55 м²", figure: "55", title: "Сітіхаус 55 м²", total: "два поверхи",
    firstFloorM2: 29.15, price: "від 33 250 $", priceNote: "1 496 250 грн при повній оплаті", // C-001
    floors: [ // C-004
      { name: "2-й поверх", area: "25,49 м²", rooms: [
        { name: "Коридор", m2: 3.32 }, { name: "Дитяча", m2: 6.92 }, { name: "Спальня", m2: 15.25, shown: "15,25 м²" }] },
      { name: "1-й поверх", area: "29,15 м²", rooms: [
        { name: "Передпокій", m2: 3.04 }, { name: "Студія", m2: 21.79, shown: "21,79 м²" }, { name: "Санвузол", m2: 4.32 }] },
    ],
    future: "Сітіхаус 55 м²: 3D-тур",
  },
  {
    id: "h77", tab: "77 м²", figure: "77", title: "Сітіхаус 77 м²", total: "два поверхи",
    firstFloorM2: 40.89, price: "від 55 080 $", // C-002
    floors: [ // C-005
      { name: "2-й поверх", area: "37,23 м²", rooms: [
        { name: "Коридор", m2: 3.87 }, { name: "Санвузол", m2: 4.56 }, { name: "Спальня", m2: 16.42 }, { name: "Спальня", m2: 12.38 }] },
      { name: "1-й поверх", area: "40,89 м²", rooms: [
        { name: "Передпокій", m2: 3.68 }, { name: "Студія", m2: 21.58 }, { name: "Санвузол", m2: 4.08 }, { name: "Спальня", m2: 11.55 }] },
    ],
    future: "Сітіхаус 77 м²: 3D-тур",
  },
  {
    id: "apt", tab: "Апартаменти", figure: "22,8", title: "Апартаменти 22,8 м²", total: "один рівень",
    firstFloorM2: 22.8, price: "22 750 $", // C-003
    priceNote: "Також 45,6, 56,5 і 56,9 м²: ціну уточнює відділ продажу",
    floors: [],
    future: "Апартаменти",
  },
];
