import { CartProvider } from "@/lib/shopify/cart-context"
import { SiteHeader } from "@/components/ui/site-header"
import { SiteFooter } from "@/components/ui/site-footer"
import { CartDrawer } from "@/components/commerce/cart-drawer"
import { PageTransition } from "@/components/ui/page-transition"

export default function StoreLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <CartProvider>
      <PageTransition />
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
      <CartDrawer />
    </CartProvider>
  )
}
