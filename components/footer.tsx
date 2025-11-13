"use client"
import { motion } from "framer-motion"
import { Instagram, Twitter, Facebook, ArrowUpRight } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    쇼핑: [
      { name: "신상품", href: "#" },
      { name: "체어", href: "#" },
      { name: "테이블", href: "#" },
      { name: "수납", href: "#" },
      { name: "조명", href: "#" },
    ],
    "회사 소개": [
      { name: "브랜드 이야기", href: "#" },
      { name: "장인 정신", href: "#" },
      { name: "지속 가능성", href: "#" },
      { name: "채용 정보", href: "#" },
      { name: "보도 자료", href: "#" },
    ],
    고객지원: [
      { name: "문의하기", href: "#" },
      { name: "사이즈 가이드", href: "#" },
      { name: "케어 안내", href: "#" },
      { name: "배송 정보", href: "#" },
      { name: "반품 정책", href: "#" },
    ],
  }

  const socialLinks = [
    { name: "인스타그램", icon: Instagram, href: "#" },
    { name: "트위터", icon: Twitter, href: "#" },
    { name: "페이스북", icon: Facebook, href: "#" },
  ]

  return (
    <footer className="bg-white/[0.02] border-t border-white/[0.02]">
      <div className="container-custom py-16 lg:py-20">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-neutral-900 mb-4">KATACHI</h3>
              <p className="text-neutral-600 mb-6 leading-relaxed">
                벨기에에서 설계하고 오래도록 사용할 수 있도록 제작합니다. 숨 쉬는 공간을 위한 타임리스 가구를 오크, 스틸,
                리넨 소재로 완성합니다.
              </p>
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 transition-all duration-200"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <social.icon size={18} />
                    <span className="sr-only">{social.name}</span>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Links Sections */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-12">
              {Object.entries(footerLinks).map(([category, links], index) => (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <h4 className="font-semibold text-neutral-900 mb-4">{category}</h4>
                  <ul className="space-y-3">
                    {links.map((link) => (
                      <li key={link.name}>
                        <a
                          href={link.href}
                          className="text-neutral-600 hover:text-neutral-900 transition-colors duration-200 group flex items-center"
                        >
                          {link.name}
                          <ArrowUpRight
                            size={14}
                            className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <motion.div
          className="pt-8 pb-4 border-t border-neutral-200 flex justify-center items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6 text-sm text-neutral-500 text-center">
            <p>&copy; {currentYear} KATACHI Studio. 모든 권리를 보유합니다.</p>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-neutral-700 transition-colors">
                개인정보 처리방침
              </a>
              <a href="#" className="hover:text-neutral-700 transition-colors">
                이용 약관
              </a>
              <a href="#" className="hover:text-neutral-700 transition-colors">
                쿠키 정책
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
