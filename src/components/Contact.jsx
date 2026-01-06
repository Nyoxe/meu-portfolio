import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Send } from 'lucide-react'
import { toast } from 'sonner'

function Contact() {
    const [isLoading, setIsLoading] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()

        // Pega os valores do formulário
        const formData = new FormData(e.target)
        const name = formData.get('name')
        const email = formData.get('email')

        // Validação básica
        if (!name || !email) {
            toast.error('Preencha todos os campos!')
            return
        }

        // Estado de carregamento
        setIsLoading(true)

        // Simulação de API com 2 segundos
        setTimeout(() => {
            toast.success('Mensagem enviada! Entrarei em contato em breve.')
            setIsLoading(false)
            // Limpa os campos do formulário
            e.target.reset()
        }, 2000)
    }

    return (
        <section id="contact" className="relative z-10 py-24 px-6 bg-dark-800/30 scroll-mt-20">
            <motion.div
                className="max-w-4xl mx-auto"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7 }}
            >
                {/* Header da seção */}
                <div className="text-center mb-16">
                    <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                        <span className="text-white">Vamos </span>
                        <span className="bg-gradient-to-r from-neon-purple to-neon-pink bg-clip-text text-transparent">
                            Conversar?
                        </span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Tem um projeto em mente? Estou sempre aberto a discutir novas oportunidades e ideias interessantes.
                    </p>
                </div>

                {/* Formulário */}
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Nome */}
                    <div>
                        <label htmlFor="name" className="block text-sm font-semibold text-gray-300 mb-2">
                            Nome
                        </label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            required
                            className="w-full px-4 py-3 bg-dark-700/50 border border-dark-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-neon-purple focus:ring-2 focus:ring-neon-purple/20 transition-all"
                            placeholder="Seu nome completo"
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-gray-300 mb-2">
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            required
                            className="w-full px-4 py-3 bg-dark-700/50 border border-dark-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-neon-purple focus:ring-2 focus:ring-neon-purple/20 transition-all"
                            placeholder="seu@email.com"
                        />
                    </div>

                    {/* Mensagem */}
                    <div>
                        <label htmlFor="message" className="block text-sm font-semibold text-gray-300 mb-2">
                            Mensagem
                        </label>
                        <textarea
                            id="message"
                            name="message"
                            required
                            rows="6"
                            className="w-full px-4 py-3 bg-dark-700/50 border border-dark-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-neon-purple focus:ring-2 focus:ring-neon-purple/20 transition-all resize-none"
                            placeholder="Conte-me sobre seu projeto..."
                        />
                    </div>

                    {/* Botão Submit */}
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="btn-primary w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <span className="flex items-center gap-2 justify-center">
                            <Send className="w-5 h-5" />
                            {isLoading ? 'Enviando...' : 'Enviar Mensagem'}
                        </span>
                    </button>
                </form>
            </motion.div>
        </section>
    )
}

export default Contact
