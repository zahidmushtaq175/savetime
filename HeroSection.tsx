import React from 'react';
import { motion } from 'framer-motion';

export default function HeroSection() {
    return (
        <section className="relative min-h-screen flex items-center justify-center bg-[#0D0D0D] overflow-hidden">
            {/* Background Ambient Glows */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#8A2387] rounded-full mix-blend-screen filter blur-[128px] opacity-40 animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#00F2FE] rounded-full mix-blend-screen filter blur-[128px] opacity-40 animate-pulse delay-75"></div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 text-center flex flex-col items-center mt-20">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-tight"
                >
                    A simple to-do list & timer app <br className="hidden md:block" />
                    that gets you into <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F2FE] via-[#8A2387] to-[#E94057]">deep focus.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="mt-6 text-lg md:text-xl text-[#A1A1AA] max-w-2xl"
                >
                    Take control of your day. A sleek, minimal widget that lives on your desktop, combining powerful task management with the proven Pomodoro technique.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="mt-10 flex flex-col sm:flex-row gap-4"
                >
                    <button className="px-8 py-4 rounded-full font-medium text-white bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 hover:border-[#00F2FE] transition-all duration-300 shadow-[0_0_20px_rgba(0,242,254,0.2)]">
                        Download for Mac
                    </button>
                    <button className="px-8 py-4 rounded-full font-medium text-white bg-[#1A1A1A] border border-white/10 hover:bg-white/5 transition-all duration-300 hover:border-[#E94057]">
                        Download for Windows
                    </button>
                </motion.div>

                {/* Floating App Mockup */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.6 }}
                    className="mt-20 relative w-full max-w-4xl mx-auto mb-16"
                >
                    <div className="absolute inset-0 bg-gradient-to-t from-[#00F2FE] to-[#8A2387] blur-[100px] opacity-30 rounded-full"></div>
                    <div className="relative rounded-2xl overflow-hidden border border-white/10 glass-panel shadow-2xl bg-[#1A1A1A]/80 backdrop-blur-3xl">
                        {/* Mockup UI Window Header */}
                        <div className="h-10 flex items-center px-4 border-b border-white/5 bg-white/5">
                            <div className="flex space-x-2">
                                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                            </div>
                            <div className="mx-auto text-xs text-white/50 font-medium">blitz_app</div>
                        </div>
                        {/* Mockup Content */}
                        <div className="h-[450px] flex items-center justify-center p-8 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/5 via-transparent to-transparent">
                            <div className="text-[#A1A1AA] flex flex-col items-center">
                                {/* Simulated Timer Ring */}
                                <div className="w-48 h-48 rounded-full border-[6px] border-[#1A1A1A] flex items-center justify-center shadow-[0_0_50px_rgba(138,35,135,0.2)] relative">
                                    <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                                        <circle cx="90" cy="90" r="84" className="stroke-[#8A2387]" strokeWidth="6" fill="transparent" strokeDasharray="527" strokeDashoffset="120" strokeLinecap="round" />
                                    </svg>
                                    <span className="font-extrabold text-5xl text-white tracking-widest drop-shadow-md">
                                        25:00
                                    </span>
                                </div>
                                <p className="mt-8 text-white/90 font-medium text-lg tracking-wide">Focusing on: <span className="text-[#00F2FE]">Landing Page Design</span></p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
