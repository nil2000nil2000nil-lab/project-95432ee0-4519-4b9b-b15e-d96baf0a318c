import { createFileRoute } from "@tanstack/react-router";

import { AnnouncementBar, Header } from "@/components/modena/Header";
import { CartDrawer, ContactFab, QuickView, SearchOverlay, SizeGuide, WishlistDrawer } from "@/components/modena/overlays";
import { About, Experiences, Footer, Inspiration, Newsletter } from "@/components/modena/sections-end";
import { AccessoriesEdit, Catalogue, CompleteLook, Editorial, Offers } from "@/components/modena/sections-mid";
import { Categories, Collection, Hero, NewArrivals, Philosophy } from "@/components/modena/sections-top";
import { categoryLabels, colors, type CategoryId, type ColorId } from "@/data/modena";
import { sortLabels, type Filters, type SortId } from "@/lib/shop";
import { ShopProvider } from "@/store/shop";

const title = "مدنا | MODENA — کالکشن پاییز و زمستان پوشاک زنانه";
const description =
  "مدنا؛ اصالت در هر انتخاب. مانتو و پالتو، شال و روسری، کیف، کفش و اکسسوری زنانه در ست‌های هماهنگ بژ و موکا.";

export const Route = createFileRoute("/")({
  // Catalogue filters live in the URL; every field is optional.
  validateSearch: (search: Record<string, unknown>): Filters => {
    const out: Filters = {};
    const cat = search["cat"];
    const color = search["color"];
    const size = search["size"];
    const sort = search["sort"];
    if (typeof cat === "string" && cat in categoryLabels) out.cat = cat as CategoryId;
    if (typeof color === "string" && color in colors) out.color = color as ColorId;
    if (typeof size === "string" || typeof size === "number") out.size = String(size);
    if (typeof sort === "string" && sort in sortLabels && sort !== "curated") out.sort = sort as SortId;
    return out;
  },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <ShopProvider>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:bg-ivory focus:px-4 focus:py-2 focus:text-espresso">
        پرش به محتوای اصلی
      </a>
      <AnnouncementBar />
      <Header />
      <main id="main" className="overflow-x-clip">
        <Hero />
        <Philosophy />
        <Categories />
        <Collection />
        <NewArrivals />
        <CompleteLook />
        <Editorial />
        <Catalogue />
        <AccessoriesEdit />
        <Offers />
        <About />
        <Experiences />
        <Newsletter />
        <Inspiration />
      </main>
      <Footer />
      <ContactFab />
      <CartDrawer />
      <WishlistDrawer />
      <SearchOverlay />
      <QuickView />
      <SizeGuide />
    </ShopProvider>
  );
}
