import React, { Suspense } from "react"

import VariantImageGallery from "@modules/products/components/image-gallery/variant-image-gallery"
import ProductActions from "@modules/products/components/product-actions"
import ProductOnboardingCta from "@modules/products/components/product-onboarding-cta"
import ProductTabs from "@modules/products/components/product-tabs"
import RelatedProducts from "@modules/products/components/related-products"
import ProductInfo from "@modules/products/templates/product-info"
import SkeletonRelatedProducts from "@modules/skeletons/templates/skeleton-related-products"
import { notFound } from "next/navigation"
import { HttpTypes } from "@medusajs/types"

type ProductTemplateProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  countryCode: string
}

const ProductTemplate: React.FC<ProductTemplateProps> = ({
  product,
  region,
  countryCode,
}) => {
  if (!product || !product.id) {
    return notFound()
  }

  return (
    <>
      <div
        className="
          content-container
          relative
          flex
          flex-col
          gap-y-8
          py-8
          small:flex-row
          small:items-start
          small:gap-x-6
          medium:gap-x-8
          large:gap-x-12
        "
        data-testid="product-container"
      >
        {/* LEFT: Product information */}
        <div
          className="
            flex
            w-full
            shrink-0
            flex-col
            gap-y-6
            py-4
            small:sticky
            small:top-48
            small:w-[240px]
            small:py-0
            medium:w-[260px]
            large:w-[280px]
          "
        >
          <ProductInfo product={product} />
          <ProductTabs product={product} />
        </div>

        {/* CENTER: Product gallery */}
        <div
          className="
            relative
            block
            w-full
            min-w-0
            small:flex-1
            small:max-w-[600px]
            medium:max-w-[620px]
            large:max-w-[680px]
          "
        >
          <VariantImageGallery product={product} />
        </div>

        {/* RIGHT: Product actions */}
        <div
          className="
            flex
            w-full
            shrink-0
            flex-col
            gap-y-8
            py-4
            small:sticky
            small:top-48
            small:w-[260px]
            small:py-0
            medium:w-[280px]
            large:w-[300px]
          "
        >
          <ProductOnboardingCta />
          <ProductActions product={product} region={region} />
        </div>
      </div>

      {/* Related products */}
      <div
        className="content-container my-16 small:my-32"
        data-testid="related-products-container"
      >
        <Suspense fallback={<SkeletonRelatedProducts />}>
          <RelatedProducts product={product} countryCode={countryCode} />
        </Suspense>
      </div>
    </>
  )
}

export default ProductTemplate
