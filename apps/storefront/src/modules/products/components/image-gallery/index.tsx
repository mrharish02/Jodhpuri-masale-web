"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { HttpTypes } from "@medusajs/types"

type ImageGalleryProps = {
  images: HttpTypes.StoreProductImage[]
}

const ImageGallery = ({ images }: ImageGalleryProps) => {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const thumbnailRefs = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => {
    setSelectedIndex(0)
    thumbnailRefs.current = []
  }, [images])

  if (!images?.length) {
    return null
  }

  const selectedImage = images[selectedIndex] ?? images[0]

  const selectImage = (index: number) => {
    setSelectedIndex(index)

    thumbnailRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    })
  }

  const previousImage = () => {
    selectImage(
      selectedIndex === 0 ? images.length - 1 : selectedIndex - 1
    )
  }

  const nextImage = () => {
    selectImage(
      selectedIndex === images.length - 1 ? 0 : selectedIndex + 1
    )
  }

  return (
    <div className="w-full min-w-0">
      <div className="relative w-full">
        {/* Main image */}
        <div className="group relative w-full aspect-square overflow-hidden rounded-xl bg-gray-50 p-3 small:mr-[104px] small:w-[calc(100%-104px)] small:p-4">
          {!!selectedImage.url && (
            <Image
              key={selectedImage.id}
              src={selectedImage.url}
              alt={selectedImage.alt || "Product image"}
              fill
              priority
              className="object-contain"
              sizes="(max-width: 640px) 100vw, 45vw"
            />
          )}

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={previousImage}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-sm opacity-100 transition hover:bg-white small:opacity-0 small:group-hover:opacity-100"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={nextImage}
                aria-label="Next image"
                className="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-sm opacity-100 transition hover:bg-white small:opacity-0 small:group-hover:opacity-100"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </>
          )}
        </div>

        {/* Mobile horizontal thumbnails */}
        {images.length > 1 && (
          <div className="mt-3 flex w-full gap-2 overflow-x-auto pb-1 small:hidden">
            {images.map((image, index) => (
              <button
                key={image.id}
                ref={(element) => {
                  thumbnailRefs.current[index] = element
                }}
                type="button"
                onClick={() => selectImage(index)}
                aria-label={`View image ${index + 1}`}
                aria-current={index === selectedIndex}
                className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 bg-gray-50 ${
                  index === selectedIndex
                    ? "border-black"
                    : "border-transparent opacity-70"
                }`}
              >
                {!!image.url && (
                  <Image
                    src={image.url}
                    alt={image.alt || `Product image ${index + 1}`}
                    fill
                    sizes="64px"
                    className="object-contain p-1"
                  />
                )}
              </button>
            ))}
          </div>
        )}

        {/* Desktop vertical thumbnails */}
        {images.length > 1 && (
          <div className="absolute right-0 top-4 bottom-4 hidden w-[88px] small:flex">
            <div className="flex h-full w-[72px] flex-col gap-2 overflow-y-auto overflow-x-hidden pr-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {images.map((image, index) => (
                <button
                  key={image.id}
                  ref={(element) => {
                    thumbnailRefs.current[index] = element
                  }}
                  type="button"
                  onClick={() => selectImage(index)}
                  aria-label={`View image ${index + 1}`}
                  aria-current={index === selectedIndex}
                  className={`relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-lg border-2 bg-gray-50 ${
                    index === selectedIndex
                      ? "border-black"
                      : "border-transparent opacity-70 hover:border-gray-300 hover:opacity-100"
                  }`}
                >
                  {!!image.url && (
                    <Image
                      src={image.url}
                      alt={image.alt || `Product image ${index + 1}`}
                      fill
                      sizes="72px"
                      className="object-contain p-1"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ImageGallery
