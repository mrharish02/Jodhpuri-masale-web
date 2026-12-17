import { Suspense } from "react"

import { listLocales } from "@lib/data/locales"
import { getLocale } from "@lib/data/locale-actions"
import { listRegions } from "@lib/data/regions"
import { StoreRegion } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import Search from "@modules/layout/components/search"
import SideMenu from "@modules/layout/components/side-menu"

export default async function Nav() {
  const [regions, locales, currentLocale] = await Promise.all([
    listRegions().then((regions: StoreRegion[]) => regions),
    listLocales(),
    getLocale(),
  ])

  return (
    <div className="sticky top-0 inset-x-0 z-50">
      {/* Announcement strip */}
      <div className="bg-[#7f1d1d] text-white text-center py-2 px-4">
        <p className="text-[10px] sm:text-xs tracking-[0.16em] uppercase">
          Bringing the authentic taste of Jodhpur to your home
        </p>
      </div>

      <header className="relative bg-[#fffdf8]/95 backdrop-blur-md border-b border-[#eee7dc]">
        <nav className="content-container w-full h-[72px] flex items-center justify-between">
          {/* Left: mobile menu and desktop links */}
          <div className="flex items-center flex-1 gap-8 h-full">
            <div className="h-full flex items-center">
              <SideMenu
                regions={regions}
                locales={locales}
                currentLocale={currentLocale}
              />
            </div>

            <div className="hidden lg:flex items-center gap-7 text-[13px] tracking-wide text-[#51483f]">
              <LocalizedClientLink href="/" className="hover:text-[#991b1b] transition-colors">
                Home
              </LocalizedClientLink>
              <LocalizedClientLink href="/store" className="hover:text-[#991b1b] transition-colors">
                Shop
              </LocalizedClientLink>
              <LocalizedClientLink href="/about" className="hover:text-[#991b1b] transition-colors">
                Our Story
              </LocalizedClientLink>
              <LocalizedClientLink href="/contact" className="hover:text-[#991b1b] transition-colors">
                Contact
              </LocalizedClientLink>
            </div>
          </div>

          {/* Center: brand */}
          <div className="flex items-center justify-center shrink-0">
            <LocalizedClientLink
              href="/"
              className="flex flex-col items-center leading-none"
              data-testid="nav-store-link"
            >
              <span className="font-serif text-xl sm:text-2xl font-semibold tracking-[0.04em] text-[#7f1d1d]">
                JODHPURI
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-[0.34em] text-[#8b6b45] mt-1">
                MASALE
              </span>
            </LocalizedClientLink>
          </div>

          {/* Right: actions */}
          <div className="flex items-center justify-end flex-1 gap-4 sm:gap-6 h-full text-[#51483f]">
            <Search />

            <div className="hidden small:flex items-center">
              <LocalizedClientLink
                className="text-[13px] hover:text-[#991b1b] transition-colors"
                href="/account"
                data-testid="nav-account-link"
              >
                Account
              </LocalizedClientLink>
            </div>
            <Suspense
              fallback={
                <LocalizedClientLink
                  className="text-[13px] hover:text-[#991b1b] transition-colors"
                  href="/cart"
                  data-testid="nav-cart-link"
                >
                  Cart (0)
                </LocalizedClientLink>
              }
            >
              <CartButton />
            </Suspense>
          </div>
        </nav>
      </header>
    </div>
  )
}
