import React from 'react'
import { motion } from 'framer-motion'

function About() {
    return (
        <section className="relative z-10 py-24 px-6">
            <div className="max-w-6xl mx-auto">
                {/* Grid Layout: 2 colunas desktop, empilhado mobile */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Coluna Esquerda: Imagem */}
                    <motion.div
                        className="flex justify-center lg:justify-start"
                        initial={{ opacity: 0, x: -100 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                    >
                        <div className="relative">
                            {/* Glow effect atrás da imagem */}
                            <div className="absolute inset-0 bg-gradient-to-r from-neon-purple to-neon-pink rounded-3xl blur-2xl opacity-30"></div>

                            {/* Imagem de perfil */}
                            <img
                                src="https://github.com/shadcn.png"
                                alt="Daniel - Desenvolvedor Front-end"
                                className="relative w-64 h-64 md:w-80 md:h-80 rounded-3xl object-cover border-4 border-neon-purple/30 shadow-2xl shadow-purple-500/50"
                            />
                        </div>
                    </motion.div>

                    {/* Coluna Direita: Texto */}
                    <motion.div
                        initial={{ opacity: 0, x: 100 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                    >
                        {/* Título */}
                        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                            <span className="text-white">Mais que código, </span>
                            <span className="bg-gradient-to-r from-neon-purple to-neon-pink bg-clip-text text-transparent">
                                resolvo problemas
                            </span>
                        </h2>

                        {/* Parágrafo 1 */}
                        <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-4">
                            Sou um <span className="text-neon-purple font-semibold">desenvolvedor front-end</span> em transição de carreira,
                            apaixonado por <span className="text-cyan-400 font-semibold">JavaScript</span> e{' '}
                            <span className="text-cyan-400 font-semibold">React</span>. Cada linha de código é uma oportunidade
                            de transformar ideias em experiências digitais memoráveis.
                        </p>

                        {/* Parágrafo 2 */}
                        <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                            Meu objetivo é criar interfaces que, além de{' '}
                            <span className="text-neon-pink font-semibold">pixel perfect</span>, sejam funcionais e intuitivas.
                            Acredito que um bom design não é apenas bonito — ele resolve problemas reais e melhora a{' '}
                            <span className="text-neon-purple font-semibold">experiência do usuário (UX)</span> de forma
                            significativa.
                        </p>

                        {/* Stats/Badges (opcional, mas adiciona impacto visual) */}
                        <div className="flex flex-wrap gap-4 mt-8">
                            <div className="px-4 py-2 bg-dark-800/50 backdrop-blur-sm border border-neon-purple/30 rounded-lg">
                                <span className="text-neon-purple font-bold text-xl">2+</span>
                                <span className="text-gray-400 text-sm ml-2">Anos de Estudo</span>
                            </div>
                            <div className="px-4 py-2 bg-dark-800/50 backdrop-blur-sm border border-cyan-400/30 rounded-lg">
                                <span className="text-cyan-400 font-bold text-xl">15+</span>
                                <span className="text-gray-400 text-sm ml-2">Projetos</span>
                            </div>
                            <div className="px-4 py-2 bg-dark-800/50 backdrop-blur-sm border border-neon-pink/30 rounded-lg">
                                <span className="text-neon-pink font-bold text-xl">100%</span>
                                <span className="text-gray-400 text-sm ml-2">Dedicação</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default About
