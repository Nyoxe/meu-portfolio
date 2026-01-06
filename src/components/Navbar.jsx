import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const navLinks = [
        { name: 'Home', href: '#' },
        { name: 'Projetos', href: '#projects' },
        { name: 'Contato', href: '#contact' }
    ]

    const handleLinkClick = (href) => {
        // Fecha o menu mobile
        setIsMenuOpen(false)

        // Scroll suave para a seção
        if (href === '#') {
            window.scrollTo({ top: 0, behavior: 'smooth' })
        } else {
            const element = document.querySelector(href)
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' })
            }
        }
    }

    return (
        <>
            {/* Navbar fixa */}
            <motion.nav
                className="fixed top-0 left-0 right-0 z-50 bg-dark-900/80 backdrop-blur-lg border-b border-dark-600/50"
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        {/* Logo */}
                        <motion.a
                            href="#"
                            onClick={(e) => {
                                e.preventDefault()
                                handleLinkClick('#')
                            }}
                            className="font-mono text-2xl font-bold text-white hover:text-neon-purple transition-colors"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            &lt;Daniel /&gt;
                        </motion.a>

                        {/* Links Desktop */}
                        <div className="hidden md:flex items-center gap-8">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={(e) => {
                                        e.preventDefault()
                                        handleLinkClick(link.href)
                                    }}
                                    className="text-gray-300 hover:text-neon-purple font-semibold transition-colors relative group"
                                >
                                    {link.name}
                                    {/* Underline effect */}
                                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-neon-purple group-hover:w-full transition-all duration-300"></span>
                                </a>
                            ))}
                        </div>

                        {/* Hambúrguer Mobile */}
                        <motion.button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="md:hidden p-2 text-white hover:text-neon-purple transition-colors"
                            whileTap={{ scale: 0.9 }}
                            aria-label="Toggle menu"
                        >
                            <Menu className="w-6 h-6" />
                        </motion.button>
                    </div>
                </div>
            </motion.nav>

            {/* Menu Mobile Overlay */}
            <AnimatePresence>
                {isMenuOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 md:hidden"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsMenuOpen(false)}
                        />

                        {/* Menu Panel */}
                        <motion.div
                            className="fixed top-0 right-0 bottom-0 w-3/4 max-w-sm bg-dark-800 z-50 md:hidden shadow-2xl"
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        >
                            <div className="flex flex-col h-full">
                                {/* Header do menu */}
                                <div className="flex items-center justify-between px-6 py-4 border-b border-dark-600">
                                    <span className="font-mono text-xl font-bold text-white">&lt;Daniel /&gt;</span>
                                    <motion.button
                                        onClick={() => setIsMenuOpen(false)}
                                        className="p-2 text-gray-400 hover:text-white transition-colors"
                                        whileTap={{ scale: 0.9 }}
                                        aria-label="Close menu"
                                    >
                                        <X className="w-6 h-6" />
                                    </motion.button>
                                </div>

                                {/* Links do menu */}
                                <nav className="flex-1 px-6 py-8">
                                    <ul className="space-y-6">
                                        {navLinks.map((link, index) => (
                                            <motion.li
                                                key={link.name}
                                                initial={{ opacity: 0, x: 50 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: index * 0.1 }}
                                            >
                                                <a
                                                    href={link.href}
                                                    onClick={(e) => {
                                                        e.preventDefault()
                                                        handleLinkClick(link.href)
                                                    }}
                                                    className="block text-2xl font-semibold text-gray-300 hover:text-neon-purple transition-colors"
                                                >
                                                    {link.name}
                                                </a>
                                            </motion.li>
                                        ))}
                                    </ul>
                                </nav>

                                {/* Footer do menu */}
                                <div className="px-6 py-4 border-t border-dark-600">
                                    <p className="text-sm text-gray-500">
                                        © 2026 Daniel
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    )
}

export default Navbar
