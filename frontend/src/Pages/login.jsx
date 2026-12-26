import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Eye, EyeOff, Zap, ShieldCheck, LockKeyhole, LoaderCircle, CheckCircle2 } from 'lucide-react';
import { auth } from './api';
import FuzzyText from '../components/FuzzyText';
import { useNavigate } from 'react-router-dom';
import '../Login.css';
import { toast } from "react-toastify"
export default function login() {
    const [mode, setMode] = useState('login');
    const [showPassword, setShowPassword] = useState(false);
    const [form, setForm] = useState({ username: '', email: '', password: '' });
    const [busy, setBusy] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [user, setUser] = useState(null);
    const navigate = useNavigate();
    // useEffect(() => { auth.me().then(({ data }) => setUser(data.user)).catch(() => { }); }, []);
    const update = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    const switchMode = (next) => { setMode(next); setError(''); setMessage(''); };

    async function submit(e) {
        e.preventDefault();

        setBusy(true);
        setError('');
        setMessage('');

        try {
            const payload = mode === 'signup'
                ? form
                : {
                    email: form.email,
                    password: form.password
                };

            const { data } = mode === 'signup'
                ? await auth.signup(payload)
                : await auth.login(payload);

            // Save authenticated user
            setUser(data.user);

            if (mode === 'login') {
                setMessage('Login successful! Welcome back.');
              
                // Redirect immediately after login
                  setTimeout(async () => {
                      await toast('🦄 welcome ', {
                    position: "top-right",
                    autoClose: 5000,
                    hideProgressBar: false,
                    closeOnClick: false,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "light",
                });

                    navigate('/', { replace: true });
                }, 1000);

            } else {
                setMessage('Account created successfully! Welcome to the crew.');

                // Redirect after 2 seconds
                setTimeout(() => {
                    navigate('/', { replace: true });
                }, 1500);
            }

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Login failed. Please check your email and password.'
            );

        } finally {
            setBusy(false);
        }
    }


    const handleGoogleLogin = () => {
        setError('');
        setMessage('');
        setBusy(true);

        window.location.href = "https://monster-engry-drink.onrender.com/auth/google";
    };

    async function logout() {
        try { await auth.logout(); } finally { setUser(null); setMessage(''); }
    }

    return <main className="page-shell">
        <div className="noise" /><div className="orb orb-one" /><div className="orb orb-two" /><div className="slash slash-a" /><div className="slash slash-b" />
        <header className="topbar"><a className="brand" href="/" aria-label="Monster home"><span className="brand-mark">M</span><span>MONSTER<small>ENERGY</small></span></a><div className="top-right"><span className="status-dot" /> <span>UNLEASH THE BEAST</span></div></header>
        <section className="layout" id="top">
            <div className="hero-copy">
                <motion.div className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1 }}><span /> FUEL YOUR NEXT MOVE</motion.div>
                <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
                    <p className="mt-5"> <FuzzyText
                        colorSplit={0}
                        trigger="hover"
                        direction="horizontal"
                        baseIntensity={0.2}
                        hoverIntensity={0.5}
                        fuzzRange={30}
                        sliceSize={1}
                        fps={60}
                        transitionDuration={0}
                        intro
                        introDuration={1400}
                        letterSpacing={0}
                        enableHover
                        clickEffect={false}
                        glitchMode={false}
                        glitchInterval={2000}
                        glitchDuration={200}

                    >
                        BREAK
                    </FuzzyText></p>
                    <em>  <FuzzyText
                        colorSplit={0}
                        trigger="hover"
                        direction="horizontal"
                        baseIntensity={0.2}
                        hoverIntensity={0.5}
                        fuzzRange={30}
                        sliceSize={1}
                        fps={60}
                        transitionDuration={0}
                        intro
                        introDuration={1400}
                        letterSpacing={0}
                        enableHover
                        clickEffect={false}
                        glitchMode={false}
                        glitchInterval={2000}
                        glitchDuration={200}
                    >

                        THE</FuzzyText></em> <span>LIMIT.</span></motion.h1>
                <motion.p className="hero-text" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .35 }}>This is your zone. Get closer to the action, unlock exclusive drops, and stay in the game.</motion.p>
                <motion.div className="hero-foot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .55 }}><div className="energy-icon"><Zap size={19} fill="currentColor" /></div><div><b>NO HALF MEASURES.</b><small>ONLY FULL SEND ENERGY.</small></div></motion.div>
            </div>
            <motion.div className="auth-card" initial={{ opacity: 0, x: 35, scale: .97 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ duration: .65, delay: .15 }}>
                <div className="card-top"><div className="card-kicker">MEMBERS ACCESS <span>/// 001</span></div><div className="mini-mark">M</div></div>
                {user ? <div className="welcome"><div className="success-icon"><CheckCircle2 size={27} /></div><div className="card-kicker">ACCESS GRANTED</div><h2>YOU’RE<br /><span>IN.</span></h2><p>Welcome to the crew, {user.username || user.email}.</p><button className="submit-btn" onClick={logout}>SIGN OUT <ArrowUpRight size={18} /></button></div> : <>
                    <h2>{mode === 'login' ? <>WELCOME<br /><span>BACK.</span></> : <>JOIN THE<br /><span>CREW.</span></>}</h2>
                    <p className="form-sub">{mode === 'login' ? 'Your next chapter starts here.' : 'Create your account. Own your energy.'}</p>
                    <div className="tabs"><button className={mode === 'login' ? 'active' : ''} onClick={() => switchMode('login')}>SIGN IN</button><button className={mode === 'signup' ? 'active' : ''} onClick={() => switchMode('signup')}>CREATE ACCOUNT</button></div>
                    <form onSubmit={submit}>
                        <AnimatePresence initial={false}>{mode === 'signup' && <motion.label className="field" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}> <span>YOUR NAME</span><input name="username" value={form.username} onChange={update} placeholder="Enter your name" autoComplete="name" required minLength="2" /></motion.label>}</AnimatePresence>
                        <label className="field"><span>EMAIL ADDRESS</span><input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" autoComplete="email" required /></label>
                        <label className="field"><span>PASSWORD</span><div className="password-wrap"><input name="password" type={showPassword ? 'text' : 'password'} value={form.password} onChange={update} placeholder="At least 8 characters" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} minLength="8" required /><button type="button" className="eye" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></label>
                        {error && <div className="alert error" role="alert">{error}</div>}{message && <div className="alert good" role="status">{message}</div>}
                        <button className="submit-btn" disabled={busy}>{busy ? <><LoaderCircle className="spin" size={18} /> PLEASE WAIT</> : <>{mode === 'login' ? 'ENTER THE ZONE' : 'CREATE ACCOUNT'} <ArrowUpRight size={18} /></>}</button>
                    </form>
                    <div className="google-divider">
                        <span></span>
                        <p>OR CONTINUE WITH</p>
                        <span></span>
                    </div>

                    {/* Google Login */}
                    <motion.button
                        type="button"
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={handleGoogleLogin}
                        disabled={busy}
                        className="google-btn"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 48 48"
                            width="21"
                            height="21"
                        >
                            <path
                                fill="#FFC107"
                                d="M43.6 20.5H42V20H24v8h11.3A12 12 0 1 1 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7A20 20 0 1 0 44 24c0-1.2-.1-2.4-.4-3.5z"
                            />
                            <path
                                fill="#FF3D00"
                                d="m6.3 14.7 6.6 4.8A12 12 0 0 1 32 15.1l5.7-5.7A20 20 0 0 0 6.3 14.7z"
                            />
                            <path
                                fill="#4CAF50"
                                d="M24 44c5.2 0 10-2 13.5-5.3l-6.2-5.2A12 12 0 0 1 12.8 28l-6.5 5A20 20 0 0 0 24 44z"
                            />
                            <path
                                fill="#1976D2"
                                d="M43.6 20.5H42V20H24v8h11.3a12 12 0 0 1-4 5.5l6.2 5.2A20 20 0 0 0 44 24c0-1.2-.1-2.4-.4-3.5z"
                            />
                        </svg>

                        <span>CONTINUE WITH GOOGLE</span>

                        <ArrowUpRight size={17} className="google-arrow" />
                    </motion.button>
                    <div className="secure-note"><ShieldCheck size={15} /> YOUR DETAILS ARE ENCRYPTED & SECURE</div>
                </>}
            </motion.div>
        </section>
        <footer><span>© {new Date().getFullYear()} MONSTER ENERGY-INSPIRED DEMO</span><span className="footer-right"><LockKeyhole size={13} /> SECURE ACCESS <i /> BUILT FOR THE BOLD</span></footer>
    </main>;
}
