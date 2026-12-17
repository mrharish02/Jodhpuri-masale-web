import { listCategories } from "@lib/data/categories"
import { listCollections } from "@lib/data/collections"
import { clx } from "@modules/common/components/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

export default async function Footer() {
  const [{ collections }, productCategories] = await Promise.all([
    listCollections({ fields: "id,handle,title" }),
    listCategories({
      fields:
        "id,name,handle,parent_category_id,category_children.id,category_children.name,category_children.handle",
    }),
  ])

  return (
    <footer className="w-full bg-[#f8f4ec] border-t border-[#e9dfd1] text-[#51483f]">
      <div className="content-container">
        {/* Main footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 py-14 md:py-20">

          {/* Brand section */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <LocalizedClientLink href="/" className="inline-flex flex-col leading-none">
              <span className="font-serif text-2xl sm:text-3xl font-semibold tracking-[0.04em] text-[#7f1d1d]">
                JODHPURI
              </span>
              <span className="text-[10px] tracking-[0.38em] text-[#8b6b45] mt-1.5">
                MASALE
              </span>
            </LocalizedClientLink>

            <p className="mt-6 max-w-xs text-sm leading-7 text-[#766b5e]">
              Bringing the authentic flavours of Jodhpur to your kitchen.
              Discover the richness of Indian spices in every meal.
            </p>

            <LocalizedClientLink
              href="/store"
              className="mt-6 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#8b2525] hover:text-[#5f1515] transition-colors"
            >
              Explore our spices <span aria-hidden="true">→</span>
            </LocalizedClientLink>
          </div>

          {/* Shop categories */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#342d26] mb-5">
              Shop
            </h3>

            <ul className="flex flex-col gap-3 text-sm text-[#766b5e]">
              <li>
                <LocalizedClientLink href="/store" className="hover:text-[#8b2525] transition-colors">
                  All products
                </LocalizedClientLink>
              </li>

              {productCategories?.slice(0, 6).map((category) => {
                if (category.parent_category_id) return null

                return (
                  <li key={category.id}>
                    <LocalizedClientLink
                      href={`/categories/${category.handle}`}
                      className="hover:text-[#8b2525] transition-colors"
                    >
                      {category.name}
                    </LocalizedClientLink>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Collections */}
          {collections && collections.length > 0 && (
            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#342d26] mb-5">
                Collections
              </h3>

              <ul className="flex flex-col gap-3 text-sm text-[#766b5e]">
                {collections.slice(0, 6).map((collection) => (
                  <li key={collection.id}>
                    <LocalizedClientLink
                      href={`/collections/${collection.handle}`}
                      className="hover:text-[#8b2525] transition-colors"
                    >
                      {collection.title}
                    </LocalizedClientLink>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Information */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#342d26] mb-5">
              Information
            </h3>

            <ul className="flex flex-col gap-3 text-sm text-[#766b5e]">
              <li>
                <LocalizedClientLink href="/about" className="hover:text-[#8b2525] transition-colors">
                  Our story
                </LocalizedClientLink>
              </li>
              <li>
                <LocalizedClientLink href="/contact" className="hover:text-[#8b2525] transition-colors">
                  Contact us
                </LocalizedClientLink>
              </li>
              <li>
                <LocalizedClientLink href="/shipping" className="hover:text-[#8b2525] transition-colors">
                  Shipping information
                </LocalizedClientLink>
              </li>
              <li>
                <LocalizedClientLink href="/returns" className="hover:text-[#8b2525] transition-colors">
                  Returns
                </LocalizedClientLink>
              </li>
            </ul>
          </div>

          {/* Customer care */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#342d26] mb-5">
              Customer care
            </h3>

            <ul className="flex flex-col gap-3 text-sm text-[#766b5e]">
              <li>
                <LocalizedClientLink href="/account" className="hover:text-[#8b2525] transition-colors">
                  My account
                </LocalizedClientLink>
              </li>
              <li>
                <LocalizedClientLink href="/search" className="hover:text-[#8b2525] transition-colors">
                  Search products
                </LocalizedClientLink>
              </li>
              <li>
                <LocalizedClientLink href="/terms" className="hover:text-[#8b2525] transition-colors">
                  Terms of service
                </LocalizedClientLink>
              </li>
              <li>
                <LocalizedClientLink href="/privacy" className="hover:text-[#8b2525] transition-colors">
                  Privacy policy
                </LocalizedClientLink>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#e5dacb] py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8b8073]">
          <p>
            © {new Date().getFullYear()} Jodhpuri Masale. All rights reserved.
          </p>

          <p className="tracking-wide">
            Made with care, inspired by Jodhpur.
          </p>
        </div>
      </div>
    </footer>
  )
}
