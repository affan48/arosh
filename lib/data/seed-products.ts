import type { ShopifyProduct, ShopifyMoney, ShopifyProductVariant } from "@/lib/shopify/types"

function pkr(amount: number): ShopifyMoney {
  return { amount: `${amount}.0`, currencyCode: "PKR" }
}

function img(url: string) {
  // Strip &width=NNN — ProductCard appends &width=800 itself
  return { url: url.replace(/&width=\d+/, ""), altText: null, width: 533, height: 533 }
}

function variant(id: string, title: string, price: number): ShopifyProductVariant {
  return {
    id,
    title,
    availableForSale: true,
    price: pkr(price),
    compareAtPrice: null,
    selectedOptions: [{ name: title === "Default Title" ? "Title" : "Shade", value: title }],
    image: null,
    quantityAvailable: 99,
  }
}

function productDescription(title: string, vendor: string, shades: string[], tags: string[]) {
  const details = [
    `${title} is part of Aroosh Cosmetics' imported beauty edit, selected for customers in Pakistan who want premium, authentic makeup and skincare with Cash on Delivery available.`,
  ]

  if (shades.length) {
    details.push(`Available options: ${shades.join(", ")}.`)
  }

  if (tags.length) {
    details.push(`Finish and category notes: ${tags.join(", ")}.`)
  }

  return {
    description: `${vendor} ${title}. ${tags.join(", ")}`,
    descriptionHtml: `<p>${details.join("</p><p>")}</p>`,
  }
}

function product(
  id: string,
  handle: string,
  title: string,
  vendor: string,
  price: number,
  imageUrl: string,
  shades: string[],
  tags: string[] = [],
): ShopifyProduct {
  const variants = shades.length
    ? shades.map((s, i) => variant(`${id}-v${i}`, s, price))
    : [variant(`${id}-v0`, "Default Title", price)]

  const image = img(imageUrl)
  const copy = productDescription(title, vendor, shades, tags)

  return {
    id,
    handle,
    title,
    description: copy.description,
    descriptionHtml: copy.descriptionHtml,
    vendor,
    tags,
    availableForSale: true,
    featuredImage: image,
    images: [image],
    priceRange: { minVariantPrice: pkr(price), maxVariantPrice: pkr(price) },
    compareAtPriceRange: { minVariantPrice: pkr(0), maxVariantPrice: pkr(0) },
    variants,
    options: [
      {
        id: `${id}-opt0`,
        name: shades.length ? "Shade" : "Title",
        values: shades.length ? shades : ["Default Title"],
      },
    ],
    seo: { title: null, description: null },
  }
}

export const SEED_PRODUCTS: ShopifyProduct[] = [
  product(
    "seed-1", "dior-backstage-glow-face-palette-001-universal",
    "Dior BACKSTAGE Glow Face Palette 001 Universal",
    "Dior", 15500,
    "https://arooshcosmetics.pk/cdn/shop/files/DiorBACKSTAGEGlowFacePalette.webp?v=1716788262&width=533",
    ["001 Universal"],
    ["glow", "palette"],
  ),
  product(
    "seed-2", "charlotte-tilbury-airbrush-flawless-longwear-foundation",
    "Charlotte Tilbury Airbrush Flawless Longwear Foundation",
    "Charlotte Tilbury", 14000,
    "https://arooshcosmetics.pk/cdn/shop/files/2_Cool_-_for_fair_skin_with_cool_undertones.webp?v=1715555750&width=533",
    ["2 Cool", "3 Neutral"],
    ["foundation", "longwear"],
  ),
  product(
    "seed-3", "nars-natural-radiant-longwear-foundation",
    "NARS Natural Radiant Longwear Foundation",
    "NARS", 17000,
    "https://arooshcosmetics.pk/cdn/shop/files/s2204717-main-zoom.webp?v=1727935208&width=533",
    [],
    ["foundation", "radiant"],
  ),
  product(
    "seed-4", "elf-halo-glow-liquid-filters",
    "e.l.f. HALO GLOW LIQUID FILTERS",
    "e.l.f.", 5500,
    "https://arooshcosmetics.pk/cdn/shop/files/82113_OpenA_R-555x555.jpg?v=1714708394&width=533",
    ["0 Fair Neutral Warm", "0.5 Fair/Light", "1 Fair Neutral Peach", "2 Fair/Light Neutral Warm", "3 Light/Medium Cool", "3.5 Medium Neutral Olive", "4 Medium Neutral", "5 Medium/Tan Warm"],
    ["glow", "liquid"],
  ),
  product(
    "seed-5", "maybelline-fit-me-loose-finishing-powder",
    "Maybelline Fit Me Loose Finishing Powder",
    "Maybelline", 3800,
    "https://arooshcosmetics.pk/cdn/shop/files/FITMEPOWER.jpg?v=1714630134&width=533",
    ["05 Fair"],
    ["powder", "finishing"],
  ),
  product(
    "seed-6", "milani-make-it-last-natural-finish-setting-spray",
    "Milani MAKE IT LAST Natural Finish Setting Spray",
    "Milani", 4000,
    "https://arooshcosmetics.pk/cdn/shop/files/1_MakeItLast_SettingSpray_03_PDP_PoductWithSwatch_Seal_2_grande_77faf687-4a7e-4e86-a207-f4bd6f5f3f26.webp?v=1716928332&width=533",
    [],
    ["setting-spray"],
  ),
  product(
    "seed-7", "maybelline-serum-lipstick-matte-finish",
    "Maybelline Serum Lipstick Matte Finish",
    "Maybelline", 4000,
    "https://arooshcosmetics.pk/cdn/shop/files/Crop_Top_001.avif?v=1772092827&width=533",
    ["Crop Top 001", "002"],
    ["lipstick", "matte"],
  ),
  product(
    "seed-8", "elf-power-grip-primer",
    "ELF Power Grip Primer",
    "e.l.f.", 4000,
    "https://arooshcosmetics.pk/cdn/shop/files/gel.jpg?v=1711392020&width=533",
    [],
    ["primer"],
  ),
  product(
    "seed-9", "rare-beauty-soft-pinch-luminous-powder-blush",
    "Rare Beauty by Selena Gomez Soft Pinch Luminous Powder Blush",
    "Rare Beauty", 9500,
    "https://arooshcosmetics.pk/cdn/shop/files/Hope_-_nude_mauve_powder.webp?v=1715580851&width=533",
    ["Hope - Nude Mauve", "Happy - Cool Pink"],
    ["blush", "powder"],
  ),
  product(
    "seed-10", "elf-halo-glow-setting-powder",
    "e.l.f. Halo Glow Setting Powder",
    "e.l.f.", 3800,
    "https://arooshcosmetics.pk/cdn/shop/files/LIGHT_ELF.jpg?v=1714630699&width=533",
    ["Light", "Light Pink"],
    ["powder", "glow"],
  ),
  product(
    "seed-11", "charlotte-tilbury-airbrush-flawless-finish-setting-powder",
    "Charlotte Tilbury Airbrush Flawless Finish Setting Powder",
    "Charlotte Tilbury", 13000,
    "https://arooshcosmetics.pk/cdn/shop/files/FRONT.webp?v=1722404454&width=533",
    ["Fair 2"],
    ["powder", "setting"],
  ),
  product(
    "seed-12", "rhode-peptide-lip-tint",
    "Rhode Peptide Lip Tint The Tinted Lip Layer",
    "Rhode", 9000,
    "https://arooshcosmetics.pk/cdn/shop/files/WhatsApp_2024-07-30T06_41_38.843Z.png?v=1722321702&width=533",
    [],
    ["lip", "tint"],
  ),
  product(
    "seed-13", "charlotte-tilbury-airbrush-flawless-setting-spray-100ml",
    "Charlotte Tilbury Airbrush Flawless Setting Spray 100 ML",
    "Charlotte Tilbury", 12000,
    "https://arooshcosmetics.pk/cdn/shop/files/11_da08b856-0b65-4462-8c03-5431dbe8eac6.webp?v=1715552351&width=533",
    [],
    ["setting-spray"],
  ),
  product(
    "seed-14", "rare-beauty-positive-light-silky-touch-highlighter",
    "Rare Beauty by Selena Gomez Positive Light Silky Touch Highlighter",
    "Rare Beauty", 9500,
    "https://arooshcosmetics.pk/cdn/shop/files/Enlighten_-_cool_champagne.webp?v=1722575589&width=533",
    ["Enlighten - Cool Champagne"],
    ["highlighter"],
  ),
  product(
    "seed-15", "nyx-makeup-setting-spray",
    "NYX Makeup Setting Spray",
    "NYX", 3550,
    "https://arooshcosmetics.pk/cdn/shop/files/Matte.jpg?v=1716927422&width=533",
    ["Matte", "Radiant"],
    ["setting-spray"],
  ),
  product(
    "seed-16", "onesize-on-til-dawn-mattifying-setting-spray",
    "ONE/SIZE On 'Til Dawn Mattifying Waterproof Setting Spray",
    "ONE/SIZE", 12000,
    "https://arooshcosmetics.pk/cdn/shop/files/s2813897-main-zoom.webp?v=1741657263&width=533",
    [],
    ["setting-spray", "waterproof"],
  ),
  product(
    "seed-17", "loreal-infallible-soft-matte-blush",
    "L'Oréal INFALLIBLE 24H Fresh Wear Soft Matte Blush",
    "L'Oréal", 3500,
    "https://arooshcosmetics.pk/cdn/shop/files/CORAL_05.jpg?v=1721072280&width=533",
    ["Coral 05", "Pink 10"],
    ["blush", "matte"],
  ),
  product(
    "seed-18", "loreal-infallible-matte-resistance-liquid-lipstick",
    "L'Oréal Infallible Matte Resistance Liquid Lipstick",
    "L'Oréal", 3400,
    "https://arooshcosmetics.pk/cdn/shop/files/Loreal_shades_lipsticks1.jpg?v=1741680944&width=533",
    ["100 Fairytale Ending"],
    ["lipstick", "matte", "liquid"],
  ),
  product(
    "seed-19", "olaplex-no-7-bonding-hair-oil",
    "Olaplex No. 7 Bonding Frizz Reduction & Heat Protection Hair Oil",
    "Olaplex", 10000,
    "https://arooshcosmetics.pk/cdn/shop/files/s2273738-main-zoom.webp?v=1723607450&width=533",
    [],
    ["hair", "oil"],
  ),
  product(
    "seed-20", "maybelline-super-stay-pressed-powder",
    "Maybelline SUPER STAY Pressed Powder",
    "Maybelline", 3800,
    "https://arooshcosmetics.pk/cdn/shop/files/110_powder.webp?v=1719893661&width=533",
    ["110", "112"],
    ["powder"],
  ),
  product(
    "seed-21", "milani-eyeshadow-palette",
    "Milani Eyeshadow Palette",
    "Milani", 6000,
    "https://arooshcosmetics.pk/cdn/shop/files/Gillded_Nude.jpg?v=1729893065&width=533",
    ["Gilded Nude", "Terra"],
    ["eyeshadow", "palette"],
  ),
  product(
    "seed-22", "sephora-favorites-gleamy-dreamy-makeup-set",
    "Sephora Favorites Gleamy Dreamy Makeup Set",
    "Sephora", 23500,
    "https://arooshcosmetics.pk/cdn/shop/files/FullSizeRender.jpg?v=1725233199&width=533",
    [],
    ["set", "gift"],
  ),
  product(
    "seed-23", "sheglam-color-bloom-liquid-blush",
    "SHEGLAM Color Bloom Liquid Blush",
    "SHEGLAM", 3500,
    "https://arooshcosmetics.pk/cdn/shop/files/Love_Cake.webp?v=1719292292&width=533",
    ["Love Cake", "On Point"],
    ["blush", "liquid"],
  ),
  product(
    "seed-24", "huda-beauty-easy-blur-primer",
    "HUDA BEAUTY Easy Blur Silicone-Free Smoothing & Pore-Minimizing Primer",
    "HUDA BEAUTY", 12000,
    "https://arooshcosmetics.pk/cdn/shop/files/s2787414-main-zoom.webp?v=1730144429&width=533",
    [],
    ["primer", "pore"],
  ),
  product(
    "seed-25", "byoma-moisturizing-gel-cream",
    "BYOMA Moisturizing Gel-Cream",
    "BYOMA", 6000,
    "https://arooshcosmetics.pk/cdn/shop/files/white_48.jpg?v=1729894454&width=533",
    [],
    ["skincare", "moisturizer"],
  ),
]
