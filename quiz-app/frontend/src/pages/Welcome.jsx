import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useSoundManager } from '../hooks/useSoundManager';
import { getConfig } from '../services/api';
import { X, Lock, Trophy, User, Sparkles, Award, Camera, Upload } from 'lucide-react';
import { useConfig } from '../context/ConfigContext';
import { useAuth } from '../context/AuthContext';
import { JagannathEyes, AshokChakra } from '../components/ThemedIcons';
import { isFinaleUnlocked } from '../utils/featureFlags';
import WhatsNewModal from '../components/WhatsNewModal';

function Welcome() {
    const [showRules, setShowRules] = useState(false);
    const [showWhatsNew, setShowWhatsNew] = useState(false);
    const [config, setConfig] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const { playSound } = useSoundManager();
    const { user } = useAuth();

    // Show "What's New" slideshow automatically to returning users who already saw the first-visit tour
    useEffect(() => {
        const hasSeenTour = localStorage.getItem('has_seen_app_tour') === 'true';
        const hasSeenWhatsNew = localStorage.getItem('whats_new_v2_seen') === 'true';
        if (hasSeenTour && !hasSeenWhatsNew) {
            const timer = setTimeout(() => setShowWhatsNew(true), 700);
            return () => clearTimeout(timer);
        }
    }, []);

    useEffect(() => {
        const fetchConfig = async () => {
            try {
                const c = await getConfig();
                setConfig(c);
            } catch (error) {
                console.error("Failed to load config", error);
            } finally {
                setLoading(false);
            }
        };
        fetchConfig();
    }, []);

    const handleStartClick = () => {
        playSound('click');
        const hasSubmitted = localStorage.getItem('has_submitted') === 'true';
        if (hasSubmitted) {
            navigate('/thank-you', { state: { alreadySubmitted: true } });
        } else {
            setShowRules(true);
        }
    };

    const confirmStart = () => {
        playSound('click');
        navigate('/quiz');
    };

    // Determine quiz state
    const isQuizClosed = config && config.quiz_active === false;
    const isLeaderboardActive = config && config.leaderboard_active === true;
    const { activeTheme } = useConfig();

    return (
        <div className="relative w-full max-w-4xl mx-auto flex flex-col items-center justify-center min-h-[60vh] text-center pt-10 sm:pt-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="z-10"
            >
                {activeTheme !== 'default' && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ 
                            opacity: 1, 
                            y: [0, -8, 0] 
                        }}
                        transition={{ 
                            opacity: { duration: 1 },
                            y: { repeat: Infinity, duration: 4, ease: "easeInOut" }
                        }}
                        className="mb-4 flex flex-col items-center gap-2 justify-center"
                    >
                        {activeTheme === 'rath_yatra' && <JagannathEyes size={80} />}
                        {activeTheme === 'independence_day' && <AshokChakra size={80} />}
                        <span className={`px-3 py-1 font-serif font-extrabold text-[10px] sm:text-xs uppercase tracking-widest rounded-full shadow-md border border-antique-gold/30 ${
                            activeTheme === 'independence_day'
                                ? 'bg-orange-600 text-white'
                                : 'bg-emerald-700 text-white'
                        }`}>
                            {activeTheme === 'rath_yatra' && 'Rath Yatra Special'}
                            {activeTheme === 'independence_day' && 'Independence Day Special'}
                        </span>
                    </motion.div>
                )}
                <h1 className="text-5xl md:text-7xl font-serif text-white mb-4 tracking-wide" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8), 0 0 20px rgba(0,0,0,0.5)' }}>
                    UCE
                </h1>
                {activeTheme === 'independence_day' ? (
                    <p className="text-xl md:text-3xl font-serif italic font-extrabold mb-8 tracking-widest uppercase bg-gradient-to-r from-orange-400 via-white to-emerald-400 bg-clip-text text-transparent drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
                        Ultimate Challenge Experience
                    </p>
                ) : (
                    <p className="text-xl md:text-3xl font-serif italic text-antique-gold mb-8 tracking-widest uppercase" style={{ textShadow: '1px 1px 2px rgba(0,0,0,1), 0 0 10px rgba(0,0,0,0.5)' }}>
                        Ultimate Challenge Experience
                    </p>
                )}
                {activeTheme === 'rath_yatra' && (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="mb-10 flex justify-center"
                    >
                        <div className="px-6 py-2 bg-black/60 backdrop-blur-md rounded-xl border border-antique-gold/30 shadow-lg">
                            <p className="text-2xl md:text-3xl font-serif text-white tracking-widest font-bold">
                                ଜୟ ଜଗନ୍ନାଥ
                            </p>
                        </div>
                    </motion.div>
                )}
                {activeTheme === 'independence_day' && (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="mb-10 flex justify-center"
                    >
                        <div className="px-6 py-2 bg-black/60 backdrop-blur-md rounded-xl border border-antique-gold/30 shadow-lg">
                            <p className="text-2xl md:text-3xl font-serif text-white tracking-widest font-bold">
                                जय हिन्द 🇮🇳
                            </p>
                        </div>
                    </motion.div>
                )}
                <div className="card-vintage max-w-lg mx-auto mb-8">
                    <p className="font-sans text-lg text-gray-200 leading-relaxed">
                        Test your knowledge and compete!<br />
                        A fun way to challenge your General Knowledge.
                    </p>
                </div>

                {/* Quick "What's New" Slideshow Trigger */}
                <div className="mb-8 flex justify-center">
                    <button
                        type="button"
                        onClick={() => {
                            playSound('click');
                            setShowWhatsNew(true);
                        }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/15 hover:bg-amber-400/25 border border-antique-gold/50 text-amber-200 text-xs font-serif font-bold tracking-wider shadow-md transition-all cursor-pointer"
                    >
                        <Sparkles size={13} className="text-antique-gold" />
                        <span>What&apos;s New in UCE &apos;87</span>
                    </button>
                </div>

                {/* CONDITIONAL CONTENT BASED ON QUIZ STATE */}
                {loading ? (
                    <div className="text-gray-300 animate-pulse">Loading...</div>
                ) : isQuizClosed && isLeaderboardActive ? (
                    // Quiz closed, leaderboard is active - show results link
                    <div className="card-vintage max-w-lg mx-auto">
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <Trophy className="text-antique-gold" size={32} />
                            <h2 className="text-2xl font-serif text-white">Quiz Closed</h2>
                        </div>
                        <p className="font-sans text-lg text-gray-200 leading-relaxed mb-6">
                            This week's quiz has ended. The results are now available!
                        </p>
                        <button
                            onClick={() => navigate('/leaderboard')}
                            className="btn-vintage text-xl py-4 px-10 shadow-2xl w-full"
                        >
                            View Results
                        </button>
                    </div>
                ) : isQuizClosed && !isLeaderboardActive ? (
                    // Quiz closed, leaderboard not yet active - coming soon
                    <div className="card-vintage max-w-lg mx-auto">
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <Lock className="text-gray-400" size={28} />
                            <h2 className="text-2xl font-serif text-white">Next Quiz Coming Soon</h2>
                        </div>
                        <p className="font-sans text-lg text-gray-300 leading-relaxed">
                            We're preparing the next challenge. Check back soon!
                        </p>
                    </div>
                ) : (
                    // Quiz is open - normal flow
                    <>
                        <div id="tour-quiz-challenge" className="flex flex-col items-center">
                            <span className="text-[11px] sm:text-xs font-mono font-bold text-amber-300 uppercase tracking-widest bg-black/50 px-3.5 py-1 rounded-full border border-antique-gold/40 mb-3 shadow flex items-center gap-1.5">
                                <span>📝 {config?.question_count || 10} Questions</span>
                                <span className="opacity-60">•</span>
                                <span>⏱️ {config?.timer_duration_minutes || 10} Mins</span>
                            </span>
                            <button
                                onClick={handleStartClick}
                                className={activeTheme === 'independence_day'
                                    ? "text-xl py-4 px-10 mb-6 w-full md:w-auto bg-gradient-to-r from-orange-500 via-white to-emerald-600 hover:from-orange-400 hover:to-emerald-500 text-[#000080] font-serif font-black rounded-lg shadow-2xl border-2 border-blue-950/40 transform hover:-translate-y-0.5 transition-all duration-200"
                                    : "btn-vintage text-xl py-4 px-10 shadow-2xl border-white/20 mb-6 w-full md:w-auto"
                                }
                            >
                                {activeTheme === 'independence_day' ? 'Unfurl the Freedom Challenge 🇮🇳' : 'Start the Challenge'}
                            </button>
                        </div>

                        <div id="tour-leaderboard" className="mt-4 flex items-center justify-center">
                            {localStorage.getItem('has_submitted') === 'true' ? (
                                <button
                                    onClick={() => {
                                        playSound('click');
                                        navigate('/leaderboard');
                                    }}
                                    className="text-antique-gold hover:text-white underline font-serif text-sm tracking-wider transition-colors"
                                >
                                    View Leaderboard
                                </button>
                            ) : (
                                <div className="flex items-center justify-center gap-2 text-gray-400 font-serif text-xs tracking-wide">
                                    <Lock size={13} />
                                    <span>Submit quiz to unlock leaderboard</span>
                                </div>
                            )}
                        </div>
                    </>
                )}

                {/* 2026 SEASON FINALE HERO CARD (Visible only when unlocked) */}
                {isFinaleUnlocked(user, config) && (
                    <div id="tour-season-finale" className="mt-8 max-w-lg mx-auto p-5 rounded-2xl bg-gradient-to-br from-[#132546]/95 via-[#0b1528]/95 to-[#1b1407]/95 border-2 border-antique-gold/60 shadow-2xl">
                        <div className="flex items-center justify-center gap-2 text-amber-300 font-serif text-xs uppercase tracking-[0.2em] mb-1">
                            <Sparkles size={14} />
                            <span>40-Week Grand Finale Showcase</span>
                            <Sparkles size={14} />
                        </div>
                        <h3 className="text-xl sm:text-2xl font-serif font-bold text-white mb-2">
                            2026 Club Rewind &amp; Personal Wrapped
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-300 font-sans mb-4">
                            Relive 40 weeks of UCE ’87 trivia! Watch the Club Highlights &amp; Hall of Fame, or unwrap your own personal 2026 story reel with certificates.
                        </p>

                        {/* Primary Action: Personal Story Reel */}
                        <div className="mb-3">
                            <button
                                onClick={() => {
                                    playSound('fanfare');
                                    navigate('/profile?playStory=true');
                                }}
                                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 hover:from-amber-200 hover:to-yellow-300 text-[#0b1528] font-serif font-black text-sm shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                            >
                                <Sparkles size={18} />
                                <span>🎬 Play My 2026 Wrapped Story</span>
                            </button>
                            <p className="text-[11px] text-amber-200/70 font-sans mt-1">
                                Personalized 6-slide story with your attendance, speed, awards &amp; certificate
                            </p>
                        </div>

                        {/* Secondary Actions: Club-Wide Rewind & Hall of Fame */}
                        <div className="flex flex-col sm:flex-row gap-2 justify-center pt-1 border-t border-antique-gold/20">
                            <button
                                onClick={() => {
                                    playSound('click');
                                    navigate('/rewind?tab=highlights');
                                }}
                                className="flex-1 py-2 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-amber-200 border border-antique-gold/40 font-serif font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                            >
                                <Trophy size={14} className="text-antique-gold" />
                                <span>🌍 Watch Club Rewind</span>
                            </button>
                            <button
                                onClick={() => {
                                    playSound('click');
                                    navigate('/rewind?tab=hallOfFame');
                                }}
                                className="flex-1 py-2 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-amber-200 border border-antique-gold/40 font-serif font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                            >
                                <Award size={14} className="text-antique-gold" />
                                <span>🏛️ Hall of Fame &amp; Awards</span>
                            </button>
                        </div>
                    </div>
                )}

                {/* YAADEIN (यादें) CLUB MEMORIES ALBUM CARD (Visible only when Finale toggle is unlocked) */}
                {isFinaleUnlocked(user, config) && (
                    <div
                        id="tour-yaadein-album"
                        className="mt-6 mb-10 max-w-lg mx-auto p-5 rounded-2xl bg-gradient-to-br from-[#161f38]/95 via-[#0b1528]/95 to-[#1f1608]/95 border-2 border-antique-gold/55 shadow-2xl"
                    >
                        <div className="flex items-center justify-center gap-2 text-amber-300 font-serif text-xs uppercase tracking-[0.2em] mb-1">
                            <Camera size={14} />
                            <span>Batch Nostalgia Gallery</span>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-serif font-bold text-white mb-1.5">
                            Yaadein <span className="text-antique-gold font-normal">• यादें</span>
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-300 font-sans mb-3.5">
                            Walk down memory lane through our batch celebrations, photos &amp; videos — or upload your own favourite moments right from your phone or desktop!
                        </p>

                        {/* Miniature 3-Photo Preview Strip */}
                        <div
                            onClick={() => {
                                playSound('click');
                                navigate('/yaadein');
                            }}
                            className="grid grid-cols-3 gap-2 mb-4 cursor-pointer group"
                        >
                            {[
                                '/yaadein/thumbs/yaadein-01.jpg',
                                '/yaadein/thumbs/yaadein-21.jpg',
                                '/yaadein/thumbs/yaadein-02.jpg',
                            ].map((src, i) => (
                                <div
                                    key={i}
                                    className="h-20 sm:h-24 rounded-lg overflow-hidden border border-antique-gold/40 group-hover:border-antique-gold transition-all bg-black/50"
                                >
                                    <img
                                        src={src}
                                        alt="Yaadein preview"
                                        loading="lazy"
                                        decoding="async"
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-col sm:flex-row gap-2.5 justify-center">
                            <button
                                type="button"
                                onClick={() => {
                                    playSound('click');
                                    navigate('/yaadein');
                                }}
                                className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 hover:from-amber-200 hover:to-yellow-300 text-[#0b1528] font-serif font-black text-xs sm:text-sm shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                            >
                                <Camera size={15} />
                                <span>🖼️ Open Yaadein Album</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    playSound('click');
                                    navigate('/yaadein?upload=true');
                                }}
                                className="py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-amber-200 border border-antique-gold/40 font-serif font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                            >
                                <Upload size={14} className="text-antique-gold" />
                                <span>+ Share Photo / Video</span>
                            </button>
                        </div>
                    </div>
                )}
            </motion.div>

            {/* Version indicator for testing */}
            <p className="absolute bottom-4 right-4 text-xs text-gray-500/50 font-mono">v1.0.1-uce</p>

            {/* What's New Slideshow Modal */}
            <WhatsNewModal isOpen={showWhatsNew} onClose={() => setShowWhatsNew(false)} />

            {/* Rules Modal */}
            <AnimatePresence>
                {showRules && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 50 }}
                            className="bg-warm-cream w-full max-w-lg rounded-lg shadow-2xl overflow-hidden border-4 border-double border-antique-gold text-left"
                        >
                            <div className="bg-royal-blue p-4 flex justify-between items-center border-b border-antique-gold">
                                <h3 className="text-xl font-serif text-antique-gold italic">
                                    {activeTheme === 'rath_yatra' ? 'Rath Yatra Special Rules' : activeTheme === 'independence_day' ? 'Independence Day Challenge Rules' : 'Game Rules'}
                                </h3>
                                <button onClick={() => setShowRules(false)} className="text-white/70 hover:text-white">
                                    <X size={24} />
                                </button>
                            </div>
                            <div className="p-6 sm:p-8 text-text-charcoal font-serif">
                                <ul className="list-disc pl-6 space-y-3.5 mb-8 text-base sm:text-lg leading-relaxed marker:text-royal-blue">
                                    <li>This week's challenge contains <strong className="text-royal-blue">{config?.question_count || 10} questions</strong>.</li>
                                    <li>You have <strong className="text-royal-blue">{config?.timer_duration_minutes || 10} minutes</strong> on the clock.</li>
                                    <li>Once started, the clock ticks continuously—no pausing.</li>
                                    <li>Each question has one correct answer.</li>
                                    <li>Highest score in the least time claims the top spot on the Leaderboard!</li>
                                </ul>
                                <button onClick={confirmStart} className="btn-vintage w-full">
                                    {activeTheme === 'rath_yatra' ? 'Pull the Chariot (Start Quiz)' : activeTheme === 'independence_day' ? 'Raise the Flag (Start Quiz)' : "I'm Ready to Play"}
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default Welcome;
