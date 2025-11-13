"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import Image from "next/image"
import { Reveal } from "./reveal"

const collections = [
  {
    id: "modern-seating",
    name: "모던 시팅",
    image: "/modern-armchair-pillows.png",
    count: "8개 작품",
  },
  {
    id: "modular-design",
    name: "모듈 디자인",
    image: "/modular-cushion-bench.png",
    count: "6개 작품",
  },
  {
    id: "cloud-collection",
    name: "클라우드 컬렉션",
    image: "/cloud-white-sofa.png",
    count: "4개 작품",
  },
  {
    id: "artistic-pieces",
    name: "아티스틱 피스",
    image: "/distressed-artistic-chair.png",
    count: "5개 작품",
  },
  {
    id: "contemporary",
    name: "컨템포러리",
    image: "/green-modular-loveseat.png",
    count: "7개 작품",
  },
  {
    id: "textural-craft",
    name: "텍스처 공예",
    image: "/braided-rope-loveseat.png",
    count: "3개 작품",
  },
  {
    id: "maximalist-art",
    name: "맥시멀리스트 아트",
    image: "/colorful-patchwork-sofa.png",
    count: "4개 작품",
  },
  {
    id: "scandinavian-comfort",
    name: "스칸디나비안 컴포트",
    image: "/minimalist-boucle-loveseat.png",
    count: "6개 작품",
  },
  {
    id: "abstract-forms",
    name: "추상적 형태",
    image: "/abstract-artistic-sofa.png",
    count: "5개 작품",
  },
  {
    id: "luxury-textures",
    name: "럭셔리 텍스처",
    image: "/textured-cream-loveseat.png",
    count: "8개 작품",
  },
]

export function CollectionStrip() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const x = useTransform(scrollYProgress, [0, 1], [0, -100])

  const itemWidth = 320 // 320px (w-80) + 32px gap = 352px per item
  const totalWidth = collections.length * (itemWidth + 32) - 32 // subtract last gap
  const containerWidth = typeof window !== "undefined" ? window.innerWidth : 1200
  const maxDrag = Math.max(0, totalWidth - containerWidth + 48) // add padding

  return (
    <section ref={containerRef} className="py-20 lg:py-32 overflow-hidden">
      <div className="mb-12">
        <Reveal>
          <div className="container-custom text-center">
            <h2 className="text-neutral-900 mb-4 text-6xl font-normal">컬렉션 둘러보기</h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              장인정신과 디자인 철학이 담긴 큐레이션 컬렉션을 만나보세요. 각 시리즈가 전하는 고유한 이야기를 경험할 수
              있습니다.
            </p>
          </div>
        </Reveal>
      </div>

      <div className="relative">
        <motion.div
          className="flex gap-8 px-6"
          style={{ x }}
          drag="x"
          dragConstraints={{ left: -maxDrag, right: 0 }}
          dragElastic={0.1}
        >
          {collections.map((collection, index) => (
            <motion.div
              key={collection.id}
              className="flex-shrink-0 w-80 group cursor-pointer"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
            >
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-4">
                <motion.div
                  className="relative w-full h-full"
                  whileHover={{ filter: "blur(1px)" }}
                  transition={{ duration: 0.3 }}
                >
                  <Image
                    src={collection.image || "/placeholder.svg"}
                    alt={collection.name}
                    fill
                    className="object-cover"
                    sizes="320px"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-all duration-300" />
                </motion.div>

                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    className="text-center text-white"
                    initial={{ opacity: 0.8 }}
                    whileHover={{ opacity: 1, scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="text-3xl font-bold tracking-wider mb-2">{collection.name}</h3>
                    <p className="text-sm opacity-90">{collection.count}</p>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div className="text-center mt-8">
        <p className="text-sm text-neutral-500">← 드래그하여 컬렉션을 살펴보세요 →</p>
      </div>
    </section>
  )
}
