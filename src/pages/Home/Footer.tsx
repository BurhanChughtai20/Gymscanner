import { motion } from "framer-motion"
import { Github, Twitter, Facebook, Dribbble } from "lucide-react"
import { tv } from "tailwind-variants"
import React from "react"
import Text from "../../component/Text";

// ⚡ Tailwind Variants Styles
const footer = tv({
  slots: {
    base: "bg-transparent w-full py-16", // full width background
    container: "mx-auto max-w-6xl px-4 lg:px-8", // centered, max 6xl
    topRow: "md:flex md:justify-between",
   logoWrap: "relative -translate-y-8 md:mb-0 flex items-center",
    logoText: "self-center text-2xl font-semibold whitespace-nowrap dark:text-white",
    grid: "grid grid-cols-2 gap-8 sm:gap-12 sm:grid-cols-3", 
    link: "text-white font-normal text-xs",
    bottomRow: "sm:flex sm:items-center sm:justify-between mt-8",
    copy: "text-sm text-gray-500 sm:text-center dark:text-gray-400",
    social: "flex mt-4 sm:justify-center sm:mt-0 gap-5 text-gray-500 hover:text-gray-900 dark:hover:text-white",
  },
});

const {
  base,
  container,
  topRow,
  logoWrap,
  logoText,
  grid, 
  link,
  bottomRow,
  copy,
  social,
} = footer()

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" }, 
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Github, href: "#", label: "Github" },
  { icon: Dribbble, href: "#", label: "Dribbble" },
]

const Footer: React.FC = () => {
  return (
    <footer className={base()}>
      <div className={container()}>
        {/* Top Section */}
        <div className={topRow()}>
          {/* Logo */}
          <motion.a
            href="/"
            className={logoWrap()}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          > 
            <Text as="h5" className={logoText()}>Gymscanner</Text>
          </motion.a>

          {/* Links Grid */}
          <motion.div
            className={grid()}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, staggerChildren: 0.1 }}
          >
            <div>
              <Text as="h6" className="mb-4">Resources</Text>
              <ul className="space-y-4">
                <li><a href="#" className={link()}>Terms of Use</a></li>
                <li><a href="#" className={link()}>Privacy Policy</a></li>
                <li><a href="#" className={link()}>Contact</a></li>
              </ul>
            </div>
            <div>
              <Text as="h6" className="mb-4">Follow Us</Text>
              <ul className="space-y-2">
                  <li><a href="#" className={link()}>Terms of Use</a></li>
                <li><a href="#" className={link()}>Privacy Policy</a></li>
                <li><a href="#" className={link()}>Contact</a></li>
              </ul>
            </div>
            <div>
              <Text as="h6" className="mb-4">Legal</Text>
              <ul className="space-y-2">
                <li><a href="#" className={link()}>Privacy Policy</a></li>
                <li><a href="#" className={link()}>Terms & Conditions</a></li>
              </ul>
            </div>
          </motion.div>
        </div>

        <hr className="my-6 border-gray-200 dark:border-gray-700 lg:my-8" />

        {/* Bottom Section */}
        <div className={bottomRow()}>
          <span className={copy()}>
            © 2025 <a href="/" className="hover:underline">Gymscanner</a>. All Rights Reserved.
          </span>

          <div className={social()}>
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                aria-label={label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <Icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
