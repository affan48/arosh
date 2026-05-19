import { getHomePage, getSiteSettings } from "@/lib/sanity/queries"
import { getFeaturedProducts } from "@/lib/shopify/queries/product"
import { SEED_PRODUCTS } from "@/lib/data/seed-products"
import { MarqueeBar } from "@/components/sections/marquee-bar"
import { AtelierIntro } from "@/components/sections/atelier-intro"
import { CategoryFeature } from "@/components/sections/category-feature"
import { FeaturedProducts } from "@/components/sections/featured-products"
import { BrandWall } from "@/components/sections/brand-wall"
import { CtaBand } from "@/components/sections/cta-band"
import { HeroSection } from "@/components/sections/hero-section"
import { PlaceholderHero } from "@/components/sections/placeholder-hero"
import type {
  HomeSection,
  HeroSection as HeroSectionType,
  MarqueeBar as MarqueeBarType,
  AtelierIntro as AtelierIntroType,
  CategoryFeature as CategoryFeatureType,
  FeaturedProducts as FeaturedProductsType,
  BrandWall as BrandWallType,
  CtaBand as CtaBandType,
} from "@/lib/sanity/types"
import type { ShopifyProduct } from "@/lib/shopify/types"

export const revalidate = 120

const DEFAULT_MARQUEE_ITEMS = [
  "FREE DELIVERY OVER Rs. 5,000",
  "NEW ARRIVALS WEEKLY",
  "CASH ON DELIVERY AVAILABLE",
  "IMPORTED PREMIUM BEAUTY",
  "AUTHENTIC PRODUCTS GUARANTEED",
]

function renderSection(
  section: HomeSection,
  index: number,
  products: ShopifyProduct[]
) {
  switch (section._type) {
    case "heroSection":
      return <HeroSection key={section._key} data={section as HeroSectionType} />

    case "marqueeBar": {
      const s = section as MarqueeBarType
      return <MarqueeBar key={section._key} items={s.items?.length ? s.items : DEFAULT_MARQUEE_ITEMS} />
    }

    case "atelierIntro":
      return <AtelierIntro key={section._key} data={section as AtelierIntroType} />

    case "categoryFeature":
      return (
        <CategoryFeature
          key={section._key}
          data={section as CategoryFeatureType}
          reverse={index % 2 !== 0}
        />
      )

    case "featuredProducts": {
      const s = section as FeaturedProductsType
      return (
        <FeaturedProducts
          key={section._key}
          headline={s.headline}
          products={products}
        />
      )
    }

    case "brandWall": {
      const s = section as BrandWallType
      return <BrandWall key={section._key} headline={s.headline} />
    }

    case "ctaBand":
      return <CtaBand key={section._key} data={section as CtaBandType} />

    default:
      return null
  }
}

export default async function HomePage() {
  const [homePage, settings, shopifyFeatured] = await Promise.all([
    getHomePage().catch(() => null),
    getSiteSettings().catch(() => null),
    getFeaturedProducts(8).catch(() => [] as ShopifyProduct[]),
  ])
  const featuredProducts = shopifyFeatured.length ? shopifyFeatured : SEED_PRODUCTS.slice(0, 8)

  const marqueeItems = settings?.announcementBar
    ? settings.announcementBar.split("|").map((s) => s.trim())
    : DEFAULT_MARQUEE_ITEMS

  /* If Sanity is not yet connected, render a placeholder home */
  if (!homePage) {
    return (
      <>
        {/* Sticky marquee */}
        <div className="sticky top-14 z-40">
          <MarqueeBar items={marqueeItems} />
        </div>

        <PlaceholderHero />

        {/* Featured products (from Shopify) */}
        {featuredProducts.length > 0 && (
          <FeaturedProducts headline="Shop the Edit" products={featuredProducts} />
        )}

        {/* Brand wall */}
        <BrandWall headline="Brands We Carry" />
      </>
    )
  }

  return (
    <>
      {/* Sticky marquee — always visible */}
      <div className="sticky top-14 z-40">
        <MarqueeBar items={marqueeItems} />
      </div>

      {/* Render CMS-driven sections */}
      {homePage.sections.map((section, index) => {
        if (section._type === "marqueeBar") return null // already rendered above
        return renderSection(section, index, featuredProducts)
      })}
    </>
  )
}
