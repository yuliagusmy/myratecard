import type { ThemeId } from "@/types/rate-card";

export interface ThemeTokens {
  id: ThemeId;
  name: string;
  nicheLabel: string;
  tagline: string;
  swatches: [string, string, string];
  isDark: boolean;
  pageBg: string;
  heroSection: string;
  sectionAlt: string;
  sectionMain: string;
  sectionDivider: string;
  headingFont: string;
  bodyText: string;
  mutedText: string;
  eyebrowText: string;
  card: string;
  cardMuted: string;
  cardHighlight: string;
  cardSelected: string;
  photoFrame: string;
  photoBackdrop: string;
  badgeSolid: string;
  badgeSoft: string;
  badgePrice: string;
  badgeSelected: string;
  metricHighlight: string;
  primaryButton: string;
  whatsappButton: string;
  secondaryButton: string;
  socialPrimaryButton: string;
  socialSecondaryButton: string;
  checkboxUnchecked: string;
  checkboxChecked: string;
  floatingBar: string;
  floatingIcon: string;
  ringFocus: string;
  printPage1Bg: string;
  printPage2Bg: string;
  printCard: string;
  printAccentCard: string;
  printBanner: string;
  printBorder: string;
}

export const RATE_CARD_THEMES: Record<ThemeId, ThemeTokens> = {
  default: {
    id: "default",
    name: "Clean Editorial",
    nicheLabel: "Default / Semua Niche",
    tagline: "Bersih, terstruktur, dan mudah dibaca oleh brand maupun agensi.",
    swatches: ["#F8F7F4", "#141413", "#0F5132"],
    isDark: false,
    pageBg: "bg-[#F8F7F4] text-[#141413]",
    heroSection: "bg-[#F8F7F4]",
    sectionAlt: "bg-white",
    sectionMain: "bg-[#F8F7F4]",
    sectionDivider: "border-t border-[#DCD8CF]",
    headingFont: "font-sans tracking-tight",
    bodyText: "text-[#141413]",
    mutedText: "text-[#4A4A46]",
    eyebrowText: "text-[#0F5132]",
    card: "bg-white border border-[#D4CFC4] rounded-2xl shadow-[0_1px_2px_rgba(20,20,19,0.05)]",
    cardMuted: "bg-[#F2EFE9] border border-[#D4CFC4] rounded-2xl",
    cardHighlight: "bg-[#EAF3EE] border border-[#0F5132] rounded-2xl",
    cardSelected: "bg-[#E4F2EA] border-2 border-[#0F5132] rounded-2xl shadow-[0_2px_10px_rgba(15,81,50,0.12)]",
    photoFrame: "bg-white border border-[#D4CFC4] rounded-2xl shadow-[0_6px_20px_rgba(20,20,19,0.06)]",
    photoBackdrop: "bg-[#E8E4DC] border border-[#D4CFC4] rounded-xl",
    badgeSolid: "bg-[#141413] text-white rounded-md",
    badgeSoft: "bg-[#EAF3EE] text-[#0F5132] border border-[#BFD7C9] rounded-lg",
    badgePrice: "bg-[#141413] text-white rounded-lg",
    badgeSelected: "bg-[#0F5132] text-white rounded-md",
    metricHighlight: "bg-[#0F5132] text-white border border-[#0F5132] rounded-2xl",
    primaryButton: "bg-[#141413] hover:bg-[#2B2B28] text-white border border-[#141413] rounded-xl",
    whatsappButton: "bg-[#0F5132] hover:bg-[#0B3F27] text-white border border-[#0F5132] rounded-xl",
    secondaryButton: "bg-white hover:bg-[#F2EFE9] text-[#141413] border border-[#BDB7AA] rounded-xl",
    socialPrimaryButton: "bg-white hover:bg-[#EAF3EE] text-[#141413] border border-[#BDB7AA] rounded-xl",
    socialSecondaryButton: "bg-[#F2EFE9] hover:bg-[#E7E2D8] text-[#141413] border border-[#BDB7AA] rounded-xl",
    checkboxUnchecked: "bg-white border-2 border-[#76726A] text-transparent rounded-md",
    checkboxChecked: "bg-[#0F5132] border-2 border-[#0F5132] text-white rounded-md",
    floatingBar: "bg-white border border-[#141413] rounded-2xl shadow-[0_10px_30px_rgba(20,20,19,0.14)]",
    floatingIcon: "bg-[#EAF3EE] text-[#0F5132] border border-[#BFD7C9] rounded-xl",
    ringFocus: "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] focus-visible:ring-offset-2",
    printPage1Bg: "bg-[#F8F7F4] text-[#141413]",
    printPage2Bg: "bg-white text-[#141413]",
    printCard: "bg-white border border-[#CFCAC0] rounded-xl",
    printAccentCard: "bg-[#EAF3EE] border border-[#0F5132] rounded-xl",
    printBanner: "bg-[#141413] text-white rounded-xl",
    printBorder: "border-[#CFCAC0]",
  },

  neobrutalism: {
    id: "neobrutalism",
    name: "Bold Neobrutalism",
    nicheLabel: "Kreatif, Urban & Enerjik",
    tagline: "Garis tegas hitam, bayangan solid, dan aksen kuning-lime yang berani.",
    swatches: ["#E8DEFF", "#FFDB58", "#A3E635"],
    isDark: false,
    pageBg: "bg-[#FAF8FF] text-black",
    heroSection: "bg-[#E8DEFF] bg-neo-dots",
    sectionAlt: "bg-[#FAF8FF]",
    sectionMain: "bg-white",
    sectionDivider: "border-t-2 sm:border-t-3 border-black",
    headingFont: "font-display tracking-tight",
    bodyText: "text-black",
    mutedText: "text-neutral-800",
    eyebrowText: "text-black",
    card: "bg-white border-2 border-black rounded-2xl shadow-[4px_4px_0_0_#000]",
    cardMuted: "bg-[#FFFBEB] border-2 border-black rounded-2xl shadow-[3px_3px_0_0_#000]",
    cardHighlight: "bg-[#FFDB58] border-2 sm:border-3 border-black rounded-2xl shadow-[4px_4px_0_0_#000]",
    cardSelected: "bg-[#A3E635] border-2 border-black rounded-2xl shadow-[4px_4px_0_0_#000]",
    photoFrame: "bg-[#A388EE] border-2 sm:border-3 border-black rounded-2xl shadow-[5px_5px_0_0_#000]",
    photoBackdrop: "bg-[#FFDB58] border-2 border-black rounded-xl shadow-[2px_2px_0_0_#000]",
    badgeSolid: "bg-black text-white rounded-md",
    badgeSoft: "bg-[#FFDB58] text-black border-2 border-black rounded-lg shadow-[2px_2px_0_0_#000]",
    badgePrice: "bg-black text-white border-2 border-black rounded-lg",
    badgeSelected: "bg-white text-black border-2 border-black rounded-md",
    metricHighlight: "bg-[#FFDB58] text-black border-2 border-black rounded-2xl shadow-[4px_4px_0_0_#000]",
    primaryButton: "bg-[#FFDB58] hover:bg-[#FFC72C] text-black border-2 border-black rounded-xl shadow-[3px_3px_0_0_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none",
    whatsappButton: "bg-[#A3E635] hover:bg-[#86EFAC] text-black border-2 border-black rounded-xl shadow-[3px_3px_0_0_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none",
    secondaryButton: "bg-white hover:bg-[#FFFBEB] text-black border-2 border-black rounded-xl shadow-[3px_3px_0_0_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none",
    socialPrimaryButton: "bg-[#A3E635] hover:bg-[#86EFAC] text-black border-2 border-black rounded-xl shadow-[3px_3px_0_0_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none",
    socialSecondaryButton: "bg-[#88AAEE] hover:bg-[#A388EE] text-black border-2 border-black rounded-xl shadow-[3px_3px_0_0_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none",
    checkboxUnchecked: "bg-white border-2 border-black text-transparent rounded-md",
    checkboxChecked: "bg-black border-2 border-black text-white rounded-md",
    floatingBar: "bg-[#FFFBEB] border-2 border-black rounded-2xl shadow-[4px_4px_0_0_#000]",
    floatingIcon: "bg-[#FFDB58] text-black border-2 border-black rounded-xl",
    ringFocus: "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2",
    printPage1Bg: "bg-[#E8DEFF] bg-neo-dots text-black",
    printPage2Bg: "bg-[#FAF8FF] text-black",
    printCard: "bg-white border-2 border-black rounded-xl shadow-[2.5px_2.5px_0_0_#000]",
    printAccentCard: "bg-[#FFDB58] border-2 border-black rounded-xl shadow-[2.5px_2.5px_0_0_#000]",
    printBanner: "bg-black text-white border-2 border-black rounded-xl",
    printBorder: "border-black",
  },

  beauty: {
    id: "beauty",
    name: "Atelier Editorial",
    nicheLabel: "Beauty, Skincare & Fashion",
    tagline: "Nuansa ivory hangat, tipografi serif editorial, dan aksen rose burgundy.",
    swatches: ["#FCF6F2", "#8F3D4B", "#2A1D19"],
    isDark: false,
    pageBg: "bg-[#FCF6F2] text-[#2A1D19]",
    heroSection: "bg-[#FCF6F2]",
    sectionAlt: "bg-white",
    sectionMain: "bg-[#FCF6F2]",
    sectionDivider: "border-t border-[#E6D5CC]",
    headingFont: "font-serif tracking-tight",
    bodyText: "text-[#2A1D19]",
    mutedText: "text-[#5C4740]",
    eyebrowText: "text-[#8F3D4B]",
    card: "bg-white border border-[#E2CEC4] rounded-2xl",
    cardMuted: "bg-[#F7ECE6] border border-[#E2CEC4] rounded-2xl",
    cardHighlight: "bg-[#F6E4E1] border border-[#8F3D4B] rounded-2xl",
    cardSelected: "bg-[#F6E4E1] border-2 border-[#8F3D4B] rounded-2xl",
    photoFrame: "bg-white border border-[#DFC7BC] rounded-2xl shadow-[0_8px_24px_rgba(42,29,25,0.06)]",
    photoBackdrop: "bg-[#EFE0D8] border border-[#DFC7BC] rounded-xl",
    badgeSolid: "bg-[#8F3D4B] text-white rounded-md",
    badgeSoft: "bg-[#F6E4E1] text-[#7A2F3D] border border-[#DFBDB8] rounded-lg",
    badgePrice: "bg-[#2A1D19] text-[#FCF6F2] rounded-lg",
    badgeSelected: "bg-[#8F3D4B] text-white rounded-md",
    metricHighlight: "bg-[#8F3D4B] text-white border border-[#8F3D4B] rounded-2xl",
    primaryButton: "bg-[#2A1D19] hover:bg-[#412E28] text-[#FCF6F2] border border-[#2A1D19] rounded-xl",
    whatsappButton: "bg-[#8F3D4B] hover:bg-[#76303D] text-white border border-[#8F3D4B] rounded-xl",
    secondaryButton: "bg-white hover:bg-[#F7ECE6] text-[#2A1D19] border border-[#D4B9AC] rounded-xl",
    socialPrimaryButton: "bg-white hover:bg-[#F6E4E1] text-[#2A1D19] border border-[#D4B9AC] rounded-xl",
    socialSecondaryButton: "bg-[#F7ECE6] hover:bg-[#EEDCD2] text-[#2A1D19] border border-[#D4B9AC] rounded-xl",
    checkboxUnchecked: "bg-white border-2 border-[#9B7E72] text-transparent rounded-md",
    checkboxChecked: "bg-[#8F3D4B] border-2 border-[#8F3D4B] text-white rounded-md",
    floatingBar: "bg-white border border-[#8F3D4B] rounded-2xl shadow-[0_10px_28px_rgba(42,29,25,0.14)]",
    floatingIcon: "bg-[#F6E4E1] text-[#8F3D4B] border border-[#DFBDB8] rounded-xl",
    ringFocus: "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F3D4B] focus-visible:ring-offset-2",
    printPage1Bg: "bg-[#FCF6F2] text-[#2A1D19]",
    printPage2Bg: "bg-white text-[#2A1D19]",
    printCard: "bg-white border border-[#DFC7BC] rounded-xl",
    printAccentCard: "bg-[#F6E4E1] border border-[#8F3D4B] rounded-xl",
    printBanner: "bg-[#2A1D19] text-[#FCF6F2] rounded-xl",
    printBorder: "border-[#DFC7BC]",
  },

  tech: {
    id: "tech",
    name: "Obsidian Spec",
    nicheLabel: "Tech, Gadget & Gaming",
    tagline: "Mode gelap kontras tinggi dengan aksen cyan dan metrik bergaya teknis.",
    swatches: ["#0B0F17", "#151D2C", "#22D3EE"],
    isDark: true,
    pageBg: "bg-[#0B0F17] text-[#F1F5F9]",
    heroSection: "bg-[#0B0F17]",
    sectionAlt: "bg-[#101622]",
    sectionMain: "bg-[#0B0F17]",
    sectionDivider: "border-t border-[#263248]",
    headingFont: "font-display tracking-tight",
    bodyText: "text-[#F1F5F9]",
    mutedText: "text-[#CBD5E1]",
    eyebrowText: "text-[#22D3EE]",
    card: "bg-[#151D2C] border border-[#2C3A52] rounded-xl",
    cardMuted: "bg-[#111827] border border-[#2C3A52] rounded-xl",
    cardHighlight: "bg-[#12263A] border border-[#22D3EE] rounded-xl",
    cardSelected: "bg-[#0F2E28] border-2 border-[#34D399] rounded-xl",
    photoFrame: "bg-[#151D2C] border border-[#2E405E] rounded-2xl shadow-[0_12px_30px_rgba(0,0,0,0.45)]",
    photoBackdrop: "bg-[#0B0F17] border border-[#2C3A52] rounded-xl",
    badgeSolid: "bg-[#22D3EE] text-[#082F49] rounded-md",
    badgeSoft: "bg-[#12263A] text-[#67E8F9] border border-[#1E4B6B] rounded-lg",
    badgePrice: "bg-[#0B0F17] text-[#38BDF8] border border-[#22D3EE] rounded-lg",
    badgeSelected: "bg-[#34D399] text-[#052E16] rounded-md",
    metricHighlight: "bg-[#12263A] text-[#F1F5F9] border border-[#22D3EE] rounded-xl",
    primaryButton: "bg-[#22D3EE] hover:bg-[#67E8F9] text-[#082F49] border border-[#22D3EE] rounded-xl",
    whatsappButton: "bg-[#34D399] hover:bg-[#6EE7B7] text-[#052E16] border border-[#34D399] rounded-xl",
    secondaryButton: "bg-[#151D2C] hover:bg-[#1E293B] text-[#F1F5F9] border border-[#3B4C68] rounded-xl",
    socialPrimaryButton: "bg-[#151D2C] hover:bg-[#1E293B] text-[#F1F5F9] border border-[#3B4C68] rounded-xl",
    socialSecondaryButton: "bg-[#12263A] hover:bg-[#183552] text-[#E0F2FE] border border-[#265073] rounded-xl",
    checkboxUnchecked: "bg-[#0B0F17] border-2 border-[#64748B] text-transparent rounded-md",
    checkboxChecked: "bg-[#34D399] border-2 border-[#34D399] text-[#052E16] rounded-md",
    floatingBar: "bg-[#151D2C] border border-[#22D3EE] rounded-2xl shadow-[0_14px_32px_rgba(0,0,0,0.6)]",
    floatingIcon: "bg-[#12263A] text-[#22D3EE] border border-[#1E4B6B] rounded-xl",
    ringFocus: "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F17]",
    printPage1Bg: "bg-[#0B0F17] text-[#F1F5F9]",
    printPage2Bg: "bg-[#101622] text-[#F1F5F9]",
    printCard: "bg-[#151D2C] border border-[#2C3A52] rounded-xl",
    printAccentCard: "bg-[#12263A] border border-[#22D3EE] rounded-xl",
    printBanner: "bg-[#151D2C] text-[#F1F5F9] border border-[#22D3EE] rounded-xl",
    printBorder: "border-[#2C3A52]",
  },

  food: {
    id: "food",
    name: "Warm Zine",
    nicheLabel: "Kuliner, F&B & Travel",
    tagline: "Palet krem hangat dan terracotta ekspresif untuk review makanan dan wisata.",
    swatches: ["#FFF9EE", "#B8421B", "#E9A83B"],
    isDark: false,
    pageBg: "bg-[#FFF9EE] text-[#26180F]",
    heroSection: "bg-[#FFF9EE]",
    sectionAlt: "bg-white",
    sectionMain: "bg-[#FFF9EE]",
    sectionDivider: "border-t border-[#E6D4BC]",
    headingFont: "font-editorial tracking-tight",
    bodyText: "text-[#26180F]",
    mutedText: "text-[#5A4031]",
    eyebrowText: "text-[#B8421B]",
    card: "bg-white border border-[#DFC9AE] rounded-2xl",
    cardMuted: "bg-[#FEF2DC] border border-[#DFC9AE] rounded-2xl",
    cardHighlight: "bg-[#FDE9C9] border border-[#B8421B] rounded-2xl",
    cardSelected: "bg-[#FDE9C9] border-2 border-[#B8421B] rounded-2xl",
    photoFrame: "bg-[#FEF2DC] border-2 border-[#26180F] rounded-2xl shadow-[4px_4px_0_0_#26180F]",
    photoBackdrop: "bg-[#F6DFBA] border border-[#26180F] rounded-xl",
    badgeSolid: "bg-[#B8421B] text-white rounded-md",
    badgeSoft: "bg-[#FDE9C9] text-[#8E3011] border border-[#E7BC83] rounded-lg",
    badgePrice: "bg-[#26180F] text-[#FFF9EE] rounded-lg",
    badgeSelected: "bg-[#B8421B] text-white rounded-md",
    metricHighlight: "bg-[#B8421B] text-white border border-[#B8421B] rounded-2xl",
    primaryButton: "bg-[#B8421B] hover:bg-[#993514] text-white border border-[#B8421B] rounded-xl",
    whatsappButton: "bg-[#26180F] hover:bg-[#3F291A] text-[#FFF9EE] border border-[#26180F] rounded-xl",
    secondaryButton: "bg-white hover:bg-[#FEF2DC] text-[#26180F] border border-[#CFAF8B] rounded-xl",
    socialPrimaryButton: "bg-[#FDE9C9] hover:bg-[#FAD9A4] text-[#26180F] border border-[#CFAF8B] rounded-xl",
    socialSecondaryButton: "bg-white hover:bg-[#FEF2DC] text-[#26180F] border border-[#CFAF8B] rounded-xl",
    checkboxUnchecked: "bg-white border-2 border-[#8F6E56] text-transparent rounded-md",
    checkboxChecked: "bg-[#B8421B] border-2 border-[#B8421B] text-white rounded-md",
    floatingBar: "bg-white border-2 border-[#26180F] rounded-2xl shadow-[4px_4px_0_0_#26180F]",
    floatingIcon: "bg-[#FDE9C9] text-[#B8421B] border border-[#E7BC83] rounded-xl",
    ringFocus: "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8421B] focus-visible:ring-offset-2",
    printPage1Bg: "bg-[#FFF9EE] text-[#26180F]",
    printPage2Bg: "bg-white text-[#26180F]",
    printCard: "bg-white border border-[#DFC9AE] rounded-xl",
    printAccentCard: "bg-[#FDE9C9] border border-[#B8421B] rounded-xl",
    printBanner: "bg-[#26180F] text-[#FFF9EE] rounded-xl",
    printBorder: "border-[#DFC9AE]",
  },

  wellness: {
    id: "wellness",
    name: "Botanical Calm",
    nicheLabel: "Lifestyle, Sport & Wellness",
    tagline: "Hijau sage lembut, ruang lega, dan komposisi organik yang tenang.",
    swatches: ["#F3F6F1", "#2F5D46", "#18261D"],
    isDark: false,
    pageBg: "bg-[#F3F6F1] text-[#18261D]",
    heroSection: "bg-[#F3F6F1]",
    sectionAlt: "bg-white",
    sectionMain: "bg-[#F3F6F1]",
    sectionDivider: "border-t border-[#D2DEC9]",
    headingFont: "font-sans tracking-tight",
    bodyText: "text-[#18261D]",
    mutedText: "text-[#43574A]",
    eyebrowText: "text-[#2F5D46]",
    card: "bg-white border border-[#C8D8C2] rounded-3xl",
    cardMuted: "bg-[#E6EFE2] border border-[#C8D8C2] rounded-3xl",
    cardHighlight: "bg-[#DFECE0] border border-[#2F5D46] rounded-3xl",
    cardSelected: "bg-[#D9EAE0] border-2 border-[#2F5D46] rounded-3xl",
    photoFrame: "bg-white border border-[#C8D8C2] rounded-3xl shadow-[0_8px_24px_rgba(24,38,29,0.06)]",
    photoBackdrop: "bg-[#DDE8D9] border border-[#C8D8C2] rounded-2xl",
    badgeSolid: "bg-[#2F5D46] text-white rounded-lg",
    badgeSoft: "bg-[#E3EFE3] text-[#234A37] border border-[#BBD2BE] rounded-xl",
    badgePrice: "bg-[#18261D] text-[#F3F6F1] rounded-xl",
    badgeSelected: "bg-[#2F5D46] text-white rounded-lg",
    metricHighlight: "bg-[#2F5D46] text-white border border-[#2F5D46] rounded-3xl",
    primaryButton: "bg-[#2F5D46] hover:bg-[#234836] text-white border border-[#2F5D46] rounded-2xl",
    whatsappButton: "bg-[#18261D] hover:bg-[#283E30] text-[#F3F6F1] border border-[#18261D] rounded-2xl",
    secondaryButton: "bg-white hover:bg-[#E6EFE2] text-[#18261D] border border-[#B5C9AE] rounded-2xl",
    socialPrimaryButton: "bg-white hover:bg-[#E6EFE2] text-[#18261D] border border-[#B5C9AE] rounded-2xl",
    socialSecondaryButton: "bg-[#E6EFE2] hover:bg-[#D6E5D0] text-[#18261D] border border-[#B5C9AE] rounded-2xl",
    checkboxUnchecked: "bg-white border-2 border-[#6D8572] text-transparent rounded-md",
    checkboxChecked: "bg-[#2F5D46] border-2 border-[#2F5D46] text-white rounded-md",
    floatingBar: "bg-white border border-[#2F5D46] rounded-3xl shadow-[0_10px_28px_rgba(24,38,29,0.14)]",
    floatingIcon: "bg-[#E3EFE3] text-[#2F5D46] border border-[#BBD2BE] rounded-2xl",
    ringFocus: "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5D46] focus-visible:ring-offset-2",
    printPage1Bg: "bg-[#F3F6F1] text-[#18261D]",
    printPage2Bg: "bg-white text-[#18261D]",
    printCard: "bg-white border border-[#C8D8C2] rounded-2xl",
    printAccentCard: "bg-[#DFECE0] border border-[#2F5D46] rounded-2xl",
    printBanner: "bg-[#18261D] text-[#F3F6F1] rounded-2xl",
    printBorder: "border-[#C8D8C2]",
  },
};

export const THEME_LIST: ThemeTokens[] = [
  RATE_CARD_THEMES.default,
  RATE_CARD_THEMES.neobrutalism,
  RATE_CARD_THEMES.beauty,
  RATE_CARD_THEMES.tech,
  RATE_CARD_THEMES.food,
  RATE_CARD_THEMES.wellness,
];

export function getThemeTokens(themeId?: string | null): ThemeTokens {
  if (themeId && themeId in RATE_CARD_THEMES) {
    return RATE_CARD_THEMES[themeId as ThemeId];
  }
  return RATE_CARD_THEMES.default;
}
