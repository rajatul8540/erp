import { useState } from 'react';
import { ArrowLeft, ArrowRight, Eye, EyeOff, Sun } from 'lucide-react';
import { motion } from 'framer-motion';
import '../../../css/public/login.css';

export default function LoginPage({ reducedMotion }) {
    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState('');

    function handleSubmit(event) {
        event.preventDefault();
        setMessage('Sign-in is not connected yet. Your details have not been sent.');
    }

    return (
        <main className="login-page">
            <div className="login-page__topbar">
                <a href="/" className="login-brand" aria-label="SolarPulse home">
                    <span className="login-brand__icon"><Sun aria-hidden="true" size={19} /></span>
                    <span>SolarPulse</span>
                </a>
                <a href="/" className="login-back-link">
                    <ArrowLeft aria-hidden="true" size={15} />
                    <span>Back to home</span>
                </a>
            </div>

            <div className="login-shell">
                <motion.section
                    className="login-story"
                    initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: reducedMotion ? 0 : 0.45 }}
                    aria-labelledby="login-story-title"
                >
                    <div className="login-story__glow" aria-hidden="true" />
                    <span className="login-eyebrow"><span /> Your energy, in focus</span>
                    <h1 id="login-story-title">A clearer view starts with you.</h1>
                    <p>Sign in to return to your solar insights and keep your energy journey moving.</p>
                    <div className="login-story__note">
                        <span className="login-story__note-icon"><Sun aria-hidden="true" size={17} /></span>
                        <span>Thoughtful solar monitoring, made simple.</span>
                    </div>
                    <div className="login-orbit login-orbit--one" aria-hidden="true" />
                    <div className="login-orbit login-orbit--two" aria-hidden="true" />
                </motion.section>

                <motion.section
                    className="login-card"
                    initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : 0.08 }}
                    aria-labelledby="login-title"
                >
                    <div className="login-card__intro">
                        <span className="login-card__kicker">Welcome back</span>
                        <h2 id="login-title">Log in to SolarPulse</h2>
                        <p>Enter your account details below.</p>
                    </div>

                    <form className="login-form" onSubmit={handleSubmit}>
                        <label className="login-field">
                            <span>Email address</span>
                            <input
                                type="email"
                                name="email"
                                autoComplete="email"
                                placeholder="you@example.com"
                                required
                            />
                        </label>

                        <label className="login-field">
                            <span>Password</span>
                            <span className="login-password-wrap">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    autoComplete="current-password"
                                    placeholder="Enter your password"
                                    required
                                />
                                <button
                                    type="button"
                                    className="login-password-toggle"
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                    onClick={() => setShowPassword((visible) => !visible)}
                                >
                                    {showPassword ? <EyeOff aria-hidden="true" size={18} /> : <Eye aria-hidden="true" size={18} />}
                                </button>
                            </span>
                        </label>

                        <div className="login-form__options">
                            <label className="login-remember">
                                <input type="checkbox" name="remember" />
                                <span>Remember me</span>
                            </label>
                            <a href="mailto:hello@solarpulse.example?subject=Password%20reset">Forgot password?</a>
                        </div>

                        <button className="login-submit" type="submit">
                            <span>Log in</span>
                            <ArrowRight aria-hidden="true" size={17} />
                        </button>
                        <p className="login-feedback" aria-live="polite">{message}</p>
                    </form>

                    <p className="login-card__footnote">Need an account? <a href="mailto:hello@solarpulse.example?subject=SolarPulse%20account">Contact our team</a></p>
                </motion.section>
            </div>
            <p className="login-copyright">© {new Date().getFullYear()} SolarPulse. All rights reserved.</p>
        </main>
    );
}
