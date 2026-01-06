import React from 'react'

const Background = () => {
    return (
        <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden">
            {/* Glowing Orbs com animação blob */}

            {/* Orb 1 - Roxo */}
            <div
                className="absolute top-20 -left-20 w-[500px] h-[500px] bg-purple-600 opacity-20 rounded-full blur-[120px] animate-blob"
            ></div>

            {/* Orb 2 - Ciano */}
            <div
                className="absolute top-40 right-20 w-[400px] h-[400px] bg-cyan-500 opacity-25 rounded-full blur-[100px] animate-blob animation-delay-2000"
                style={{ animationDelay: '2s' }}
            ></div>

            {/* Orb 3 - Azul Escuro/Roxo */}
            <div
                className="absolute -bottom-32 left-1/3 w-[450px] h-[450px] bg-blue-800 opacity-30 rounded-full blur-[110px] animate-blob animation-delay-4000"
                style={{ animationDelay: '4s' }}
            ></div>
        </div>
    )
}

export default Background
