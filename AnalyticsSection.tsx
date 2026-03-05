import React from 'react';

export default function AnalyticsSection() {
    return (
        <section className="py-24 bg-[#0D0D0D] text-white relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 right-0 w-96 h-96 bg-[#00F2FE]/20 rounded-full mix-blend-screen filter blur-[150px] -translate-y-1/2"></div>

            <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-16 relative z-10">

                {/* Left Text */}
                <div className="flex-1">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Beautiful analytics <br /> that tell a story.</h2>
                    <p className="text-[#A1A1AA] text-lg mb-8 leading-relaxed">
                        Understand your focus habits. Blitz tracks your deep work sessions and completed tasks, visualizing your productivity so you can optimize your schedule.
                    </p>
                    <ul className="space-y-4">
                        <li className="flex items-center text-white"><span className="w-1.5 h-1.5 rounded-full bg-[#00F2FE] mr-3"></span> Daily & Weekly aggregations</li>
                        <li className="flex items-center text-white"><span className="w-1.5 h-1.5 rounded-full bg-[#8A2387] mr-3"></span> Peak focus hours detection</li>
                        <li className="flex items-center text-white"><span className="w-1.5 h-1.5 rounded-full bg-[#E94057] mr-3"></span> Seamless syncing across devices</li>
                    </ul>
                </div>

                {/* Right UI Mockup */}
                <div className="flex-1 w-full max-w-lg">
                    <div className="bg-[#1A1A1A] p-6 rounded-3xl border border-white/10 shadow-2xl relative">
                        <h3 className="text-lg font-bold text-white mb-6">This Week's Focus</h3>

                        <div className="flex justify-between items-end h-40 gap-3 mb-6 border-b border-white/5 pb-4">
                            {/* Fake Bar Chart */}
                            {[40, 70, 45, 90, 60, 30, 80].map((height, i) => (
                                <div key={i} className="w-full flex justify-center group relative">
                                    <div className="absolute -top-8 bg-white text-black text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                        {height}m
                                    </div>
                                    <div
                                        className="w-full rounded-t-md bg-gradient-to-t from-[#8A2387] to-[#00F2FE] transition-all duration-500 hover:opacity-80"
                                        style={{ height: `${height}%` }}
                                    ></div>
                                </div>
                            ))}
                        </div>
                        <div className="flex justify-between text-[#A1A1AA] text-xs font-medium px-2">
                            <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
                        </div>

                        <div className="mt-8 flex gap-4">
                            <div className="bg-white/5 p-4 rounded-xl flex-1 border border-white/5">
                                <div className="text-[#A1A1AA] text-xs mb-1">Total Focus</div>
                                <div className="text-2xl font-bold text-white">12h 45m</div>
                            </div>
                            <div className="bg-white/5 p-4 rounded-xl flex-1 border border-white/5">
                                <div className="text-[#A1A1AA] text-xs mb-1">Tasks Done</div>
                                <div className="text-2xl font-bold text-white">34</div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
