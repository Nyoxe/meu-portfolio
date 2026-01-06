import React from 'react'
import { motion } from 'framer-motion'
import {
    SiJavascript,
    SiReact,
    SiTailwindcss,
    SiNodedotjs,
    SiGit,
    SiFramer
} from 'react-icons/si'

function Skills() {
    const skills = [
        {
            name: 'JavaScript',
            icon: SiJavascript,
            color: '#F7DF1E'
        },
        {
            name: 'React',
            icon: SiReact,
            color: '#61DAFB'
        },
        {
            name: 'Tailwind CSS',
            icon: SiTailwindcss,
            color: '#06B6D4'
        },
        {
            name: 'Node.js',
            icon: SiNodedotjs,
            color: '#339933'
        },
        {
            name: 'Git',
            icon: SiGit,
            color: '#F05032'
        },
        {
            name: 'Framer Motion',
            icon: SiFramer,
            color: '#0055FF'
        }
    ]

    // Variantes para animação em cascata
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
                ease: 'easeOut'
            }
        }
    }

    return (
        <section className="relative z-10 py-16 px-6">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <motion.div
                    className="text-center mb-12"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">
                        <span className="text-white">Tech </span>
                        <span className="bg-gradient-to-r from-neon-purple to-neon-pink bg-clip-text text-transparent">
                            Stack
                        </span>
                    </h2>
                    <p className="text-gray-400 text-sm md:text-base">
                        Tecnologias que domino e utilizo no dia a dia
                    </p>
                </motion.div>

                {/* Grid de Skills com animação em cascata */}
                <motion.div
                    className="flex flex-wrap justify-center gap-6"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    {skills.map((skill) => {
                        const IconComponent = skill.icon

                        return (
                            <motion.div
                                key={skill.name}
                                variants={itemVariants}
                                whileHover={{
                                    scale: 1.1,
                                    borderColor: 'rgb(168, 85, 247)',
                                    boxShadow: '0 0 20px rgba(168, 85, 247, 0.5)'
                                }}
                                className="group relative bg-dark-800/50 backdrop-blur-sm border-2 border-dark-600 rounded-2xl p-6 w-32 h-32 flex flex-col items-center justify-center gap-3 transition-all duration-300 cursor-pointer"
                            >
                                {/* Glow effect no hover */}
                                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-neon-purple/0 to-neon-pink/0 group-hover:from-neon-purple/10 group-hover:to-neon-pink/10 transition-all duration-300 pointer-events-none"></div>

                                {/* Ícone */}
                                <IconComponent
                                    className="text-5xl transition-all duration-300 group-hover:scale-110 relative z-10"
                                    style={{ color: skill.color }}
                                />

                                {/* Nome */}
                                <span className="text-xs font-semibold text-gray-300 text-center group-hover:text-white transition-colors relative z-10">
                                    {skill.name}
                                </span>
                            </motion.div>
                        )
                    })}
                </motion.div>
            </div>
        </section>
    )
}

export default Skills
