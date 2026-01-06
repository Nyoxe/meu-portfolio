import React from 'react'
import { Github, Linkedin, Instagram } from 'lucide-react'

function Footer() {
    const currentYear = new Date().getFullYear()

    const socialLinks = [
        { name: 'GitHub', icon: Github, url: 'https://github.com' },
        { name: 'LinkedIn', icon: Linkedin, url: 'https://linkedin.com' },
        { name: 'Instagram', icon: Instagram, url: 'https://instagram.com' }
    ]

    return (
        <footer className="relative z-10 py-12 px-6 border-t border-dark-600/50">
            <div className="max-w-7xl mx-auto">
                {/* Social Icons */}
                <div className="flex justify-center gap-6 mb-8">
                    {socialLinks.map((social) => {
                        const Icon = social.icon
                        return (
                            <a
                                key={social.name}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group relative p-3 bg-dark-800/50 border border-dark-600 rounded-lg hover:border-neon-purple/50 transition-all duration-300"
                                aria-label={social.name}
                            >
                                <Icon className="w-6 h-6 text-gray-400 group-hover:text-neon-purple transition-colors" />

                                {/* Tooltip */}
                                <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-dark-700 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                    {social.name}
                                </span>
                            </a>
                        )
                    })}
                </div>

                {/* Copyright */}
                <div className="text-center">
                    <p className="text-gray-400 text-sm">
                        © {currentYear} Daniel. Feito com{' '}
                        <span className="text-neon-purple font-semibold">Vibe Coding</span>
                    </p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
