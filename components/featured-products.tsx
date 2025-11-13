"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ProductCard } from "./product-card"
import { QuickLookModal } from "./quick-look-modal"
import { Reveal } from "./reveal"

const featuredProducts = [
  {
    id: "4",
    name: "베르데 모듈러 체어",
    price: "€4,890",
    image: "/green-velvet-modular-chair.png",
    badge: "신제품",
    materials: ["구리 프레임", "프리미엄 벨벳"],
    swatches: [
      { name: "포레스트 그린", color: "#355E3B" },
      { name: "세이지 그린", color: "#9CAF88" },
      { name: "코퍼", color: "#B87333" },
    ],
    quickLookImages: [
      "/green-velvet-modular-chair.png",
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
    ],
    dimensions: "가로 180cm × 세로 90cm × 높이 75cm",
  },
  {
    id: "7",
    name: "테라코타 클라우드 체어",
    price: "€5,250",
    image: "/terracotta-cloud-chair.png",
    badge: "신제품",
    materials: ["구리 프레임", "테라코타 벨벳"],
    swatches: [
      { name: "테라코타", color: "#E2725B" },
      { name: "번트 오렌지", color: "#CC5500" },
      { name: "코퍼", color: "#B87333" },
    ],
    quickLookImages: [
      "/terracotta-cloud-chair.png",
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
    ],
    dimensions: "가로 95cm × 세로 85cm × 높이 80cm",
  },
  {
    id: "8",
    name: "세이지 코퍼 라운지",
    price: "€4,675",
    image: "/sage-copper-lounge-chair.png",
    badge: "한정판",
    materials: ["구리 프레임", "세이지 벨벳"],
    swatches: [
      { name: "세이지 그린", color: "#9CAF88" },
      { name: "포레스트 그린", color: "#355E3B" },
      { name: "코퍼", color: "#B87333" },
    ],
    quickLookImages: [
      "/sage-copper-lounge-chair.png",
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
    ],
    dimensions: "가로 85cm × 세로 90cm × 높이 75cm",
  },
]

export function FeaturedProducts() {
  const [selectedProduct, setSelectedProduct] = useState<any>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleQuickLook = (product: any) => {
    setSelectedProduct(product)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedProduct(null)
  }

  return (
    <section className="py-20 lg:py-32" id="featured-products">
      <div className="container-custom">
        <Reveal>
          <div className="text-left mb-16">
            <h2 className="text-4xl text-neutral-900 mb-4 lg:text-6xl">
              주목할 <span className="italic font-light">컬렉션</span>
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl">
              장인 정신과 타임리스한 디자인 원칙을 바탕으로 정성껏 완성한 대표 작품들을 만나보세요.
            </p>
          </div>
        </Reveal>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.3,
              },
            },
          }}
        >
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.8,
                    ease: [0.21, 0.47, 0.32, 0.98],
                  },
                },
              }}
            >
              <Reveal delay={index * 0.1}>
                <ProductCard product={product} onQuickLook={handleQuickLook} />
              </Reveal>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <QuickLookModal product={selectedProduct} isOpen={isModalOpen} onClose={closeModal} />
    </section>
  )
}
