import React from 'react'
import { motion } from 'framer-motion'

function Projects() {
    const projects = [
        {
            id: 1,
            title: 'OP-TCG Deck Builder',
            description: 'Ferramenta para montar decks de One Piece focada no Buggy e Blackbeard',
            tag: 'React',
            icon: '🏴‍☠️',
            gradient: 'from-red-500 to-orange-500'
        },
        {
            id: 2,
            title: 'Finance Tracker AI',
            description: 'Dashboard de finanças pessoais com cálculo automático de retorno',
            tag: 'Fintech',
            icon: '💰',
            gradient: 'from-green-500 to-emerald-500'
        },
        {
            id: 3,
            title: 'Second Brain App',
            description: 'App gamificado para gestão de tarefas e links estilo cartoon',
            tag: 'Produtividade',
            icon: '🧠',
            gradient: 'from-purple-500 to-pink-500'
        }
    ]

    return (
        <section id="projects" className="relative z-10 py-24 px-6">
            <div className="max-w-7xl mx-auto">
                {/* Header da seção */}
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                        <span className="text-white">Meus </span>
                        <span className="bg-gradient-to-r from-neon-purple to-neon-pink bg-clip-text text-transparent">
                            Projetos
                        </span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Alguns dos projetos que desenvolvi com paixão e dedicação
                    </p>
                </motion.div>

                {/* Grid de projetos */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ scale: 1.05 }}
                            className="group relative bg-dark-800/50 backdrop-blur-sm border border-dark-600 rounded-2xl p-8 transition-all duration-300 hover:border-neon-purple/50 cursor-pointer"
                        >
                            {/* Glow effect no hover */}
                            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-neon-purple/0 to-neon-pink/0 group-hover:from-neon-purple/10 group-hover:to-neon-pink/10 transition-all duration-300"></div>

                            {/* Conteúdo do card */}
                            <div className="relative z-10">
                                {/* Ícone */}
                                <div className="text-6xl mb-6 filter grayscale group-hover:grayscale-0 transition-all duration-300">
                                    {project.icon}
                                </div>

                                {/* Tag */}
                                <div className="inline-block mb-4">
                                    <span className={`px-3 py-1 text-xs font-semibold rounded-full bg-gradient-to-r ${project.gradient} text-white`}>
                                        {project.tag}
                                    </span>
                                </div>

                                {/* Título */}
                                <h3 className="font-display text-2xl font-bold text-white mb-3 group-hover:text-neon-purple transition-colors">
                                    {project.title}
                                </h3>

                                {/* Descrição */}
                                <p className="text-gray-400 leading-relaxed mb-6">
                                    {project.description}
                                </p>

                                {/* Link/Botão */}
                                <div className="flex items-center gap-2 text-neon-purple font-semibold group-hover:gap-3 transition-all">
                                    <span>Ver detalhes</span>
                                    <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </div>
                            </div>

                            {/* Border glow effect */}
                            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                                style={{ boxShadow: '0 0 30px rgba(168, 85, 247, 0.3)' }}>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Projects
