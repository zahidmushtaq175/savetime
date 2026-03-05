import React from 'react';
import { motion } from 'framer-motion';
import { Command, LayoutElement, MousePointerClick, Zap } from 'lucide-react';

export default function BentoFeatureGrid() {
    const features = [
        {
            title: "Keyboard First",
            description: "Global hotkeys limit friction. Hit Cmd+Shift+Space to add a task from anywhere in the OS.",
            span: "col-span-1 md:col-span-2",
            gradient: "from-[#00F2FE]/10 to-transparent",
            border: "hover:border-[#00F2FE]/50",
            icon: <Command className="w-6 h-6 text-[#00F2FE] mb-4" />
        },
        {
            title: "Minimal UI",
            description: "Stays out of your way until you need it, avoiding context switching.",
            span: "col-span-1",
            gradient: "from-[#8A2387]/10 to-transparent",
            border: "hover:border-[#8A2387]/50",
            icon: <LayoutElement className="w-6 h-6 text-[#8A2387] mb-4" />
        },
        {
            title: "Smart Sorting",
            description: "AI categorically sorts tasks into Today, Upcoming, and Someday.",
            span: "col-span-1",
            gradient: "from-[#E94057]/10 to-transparent",
            border: "hover:border-[#E94057]/50",
            icon: <Zap className="w-6 h-6 text-[#E94057] mb-4" />
        },
        {
            title: "Menu-Bar Integration",
            description: "Always visible, easily accessible active timer natively located in the top menu-bar.",
            span: "col-span-1 md:col-span-2",
            gradient: "from-[#00F2FE]/10 to-transparent",
            border: "hover:border-[#00F2FE]/50",
            icon: <MousePointerClick className="w-6 h-6 text-[#00F2FE] mb-4" />
        }
    ];

    return (
        <section className="py-24 bg-[#0D0D0D] text-white">
            <div className="max-w-6xl mx-auto px-6">
                <div className="text-left mb-16 max-w-2xl">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                        Features that supercharge <br /> your workflow.
                    </h2>
                    <p className="text-[#A1A1AA] text-lg">Designed to maximize output and minimize distraction. The perfect balance between a robust to-do list and a disciplined timer.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
                    {features.map((feature, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ scale: 1.02 }}
                            className={`relative p-8 rounded-3xl bg-[#1A1A1A] border border-white/5 backdrop-blur-xl transition-all duration-300 overflow-hidden cursor-default ${feature.span} ${feature.border} group`}
                        >
                            <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

                            <div className="relative z-10 flex flex-col h-full justify-between">
                                <div>
                                    {feature.icon}
                                    <h3 className="text-2xl font-bold mb-3 tracking-wide">{feature.title}</h3>
                                </div>
                                <p className="text-[#A1A1AA] font-medium leading-relaxed">{feature.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
