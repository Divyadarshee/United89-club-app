import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Sparkles, Camera, User, Trophy, ArrowRight } from 'lucide-react';
import { useSoundManager } from '../hooks/useSoundManager';

const SLIDES = [
    {
        id: 'yaadein',
        badge: 'New Feature',
        icon: Camera,
        emoji: '📸',
        title: 'Yaadein • यादें Memory Wall',
        subtitle: 'Our shared batch photo & video nostalgia archive',
        bullets: [
            'Browse campus & reunion photos or switch to Cinema mode for videos.',
            'Upload your own favourite photos & clips directly from phone or desktop.',
            'Tap any memory for full-screen Lightbox, likes & high-res downloads.',
        ],
        ctaLabel: 'Open Yaadein Album',
        route: '/yaadein',
        accent: 'from-amber-400 via-yellow-400 to-amber-500',
    },
    {
        id: 'profile',
        badge: 'Upgraded • 3 Tabs',
        icon: User,
        emoji: '🎓',
        title: 'Revamped Profile & Certificates',
        subtitle: 'Details, 2026 Awards & 40-Week Marathon Analytics',
        bullets: [
            'Profile & Account: Update your alumni photo, club icon, city & bio.',
            'Awards & Certs: Play your 6-slide 2026 Wrapped & download high-res certificates.',
            'Stats & Journey: View your Playing Style persona, season rank & 10/10s.',
        ],
        ctaLabel: 'Explore My Profile',
        route: '/profile',
        accent: 'from-emerald-400 via-teal-400 to-cyan-400',
    },
    {
        id: 'rewind',
        badge: '2026 Grand Finale',
        icon: Trophy,
        emoji: '🌍',
        title: 'Club Rewind & Hall of Fame',
        subtitle: 'Relive 40 weeks of UCE ’87 trivia & camaraderie',
        bullets: [
            'Club Highlights: Batch rituals, fastest buzzer-beaters & weekly champions.',
            'Tough Stumpers: Revisit the trickiest questions that stumped the batch.',
            'Need a refresher anytime? Tap the Tour 🎓 button on Profile or Yaadein!',
        ],
        ctaLabel: 'Watch Club Rewind',
        route: '/rewind?tab=highlights',
        accent: 'from-purple-400 via-pink-400 to-amber-400',
    },
];

export default function WhatsNewModal({ isOpen, onClose }) {
    const [slideIdx, setSlideIdx] = useState(0);
    const navigate = useNavigate();
    const { playSound } = useSoundManager();

    useEffect(() => {
        if (!isOpen) return;
        setSlideIdx(0);
    }, [isOpen]);

    useEffect(() => {
        if (!isOpen) return;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') handleClose();
            if (e.key === 'ArrowRight') handleNext();
            if (e.key === 'ArrowLeft') handlePrev();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    });

    if (!isOpen) return null;

    const slide = SLIDES[slideIdx];
    const Icon = slide.icon;

    const handleClose = () => {
        playSound?.('click');
        localStorage.setItem('whats_new_v2_seen', 'true');
        onClose();
    };

    const handleNext = () => {
        playSound?.('click');
        if (slideIdx < SLIDES.length - 1) {
            setSlideIdx((prev) => prev + 1);
        } else {
            handleClose();
        }
    };

    const handlePrev = () => {
        if (slideIdx > 0) {
            playSound?.('click');
            setSlideIdx((prev) => prev - 1);
        }
    };

    const handleExplore = () => {
        playSound?.('click');
        localStorage.setItem('whats_new_v2_seen', 'true');
        onClose();
        navigate(slide.route);
    };

    return (
        <AnimatePresence>
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="whats-new-title"
                className="fixed inset-0 z-[9980] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
                onClick={handleClose}
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.94, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94, y: 20 }}
                    transition={{ duration: 0.22 }}
                    onClick={(e) => e.stopPropagation()}
                    className="w-full max-w-md rounded-2xl bg-gradient-to-br from-[#0d1c3a] via-[#0a1428] to-[#1a1308] border-2 border-antique-gold/70 shadow-[0_25px_70px_rgba(0,0,0,0.9)] overflow-hidden text-left text-amber-50"
                >
                    {/* Top Header */}
                    <div className="px-5 py-3.5 bg-black/40 border-b border-antique-gold/25 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Sparkles size={15} className="text-antique-gold" />
                            <span className="text-xs font-serif font-bold uppercase tracking-[0.18em] text-amber-300">
                                What&apos;s New in UCE &apos;87
                            </span>
                        </div>
                        <button
                            type="button"
                            onClick={handleClose}
                            aria-label="Close What's New"
                            className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                        >
                            <X size={18} />
                        </button>
                    </div>

                    {/* Slide Body */}
                    <div className="p-5 sm:p-6">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={slide.id}
                                initial={{ opacity: 0, x: 18 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -18 }}
                                transition={{ duration: 0.18 }}
                            >
                                <div className="flex items-center justify-between gap-2 mb-3">
                                    <span className="px-2.5 py-0.5 rounded-full bg-amber-400/15 border border-amber-400/40 text-[10px] font-mono font-bold uppercase tracking-wider text-amber-300">
                                        {slide.badge}
                                    </span>
                                    <span className="text-[11px] font-mono text-gray-400">
                                        {slideIdx + 1} / {SLIDES.length}
                                    </span>
                                </div>

                                <div className="flex items-center gap-3 mb-2">
                                    <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${slide.accent} flex items-center justify-center text-[#0b1528] shadow-lg flex-shrink-0`}>
                                        <Icon size={22} />
                                    </div>
                                    <div>
                                        <h3 id="whats-new-title" className="text-lg sm:text-xl font-serif font-bold text-white leading-tight">
                                            {slide.title}
                                        </h3>
                                        <p className="text-xs text-amber-200/80 font-sans">
                                            {slide.subtitle}
                                        </p>
                                    </div>
                                </div>

                                <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-gray-200 font-sans">
                                    {slide.bullets.map((point, idx) => (
                                        <li key={idx} className="flex items-start gap-2 leading-relaxed">
                                            <span className="text-antique-gold mt-0.5 flex-shrink-0">✦</span>
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>

                                <button
                                    type="button"
                                    onClick={handleExplore}
                                    className="mt-5 w-full py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/15 border border-antique-gold/45 text-amber-200 font-serif font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                                >
                                    <span>{slide.emoji} {slide.ctaLabel}</span>
                                    <ArrowRight size={15} />
                                </button>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Footer Navigation */}
                    <div className="px-5 py-3.5 bg-black/40 border-t border-antique-gold/20 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                            {SLIDES.map((s, idx) => (
                                <button
                                    key={s.id}
                                    type="button"
                                    onClick={() => {
                                        playSound?.('click');
                                        setSlideIdx(idx);
                                    }}
                                    aria-label={`Go to slide ${idx + 1}`}
                                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                                        idx === slideIdx
                                            ? 'w-6 bg-gradient-to-r from-amber-400 to-yellow-400'
                                            : 'w-2 bg-white/25 hover:bg-white/40'
                                    }`}
                                />
                            ))}
                        </div>

                        <div className="flex items-center gap-2">
                            {slideIdx > 0 && (
                                <button
                                    type="button"
                                    onClick={handlePrev}
                                    className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-serif font-bold text-amber-200 flex items-center gap-1 cursor-pointer"
                                >
                                    <ChevronLeft size={14} />
                                    <span>Back</span>
                                </button>
                            )}
                            <button
                                type="button"
                                onClick={handleNext}
                                className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-300 hover:to-yellow-300 text-[#0b1528] text-xs font-serif font-black shadow-md flex items-center gap-1 cursor-pointer"
                            >
                                <span>{slideIdx === SLIDES.length - 1 ? 'Got It!' : 'Next'}</span>
                                {slideIdx < SLIDES.length - 1 && <ChevronRight size={14} />}
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
