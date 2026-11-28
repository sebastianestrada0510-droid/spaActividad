import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const heroImage =
    "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=1200&q=80";

function HeroLuxury() {
    return (
        <section className="hero-luxury-wrap">
            <style>{`
                .hero-luxury-wrap {
                    background: #ffffff;
                    padding: 28px 0 18px;
                }

                .hero-shell {
                    max-width: 1280px;
                    margin: 0 auto;
                    background: #fff;
                    border-radius: 24px;
                    box-shadow: 0 16px 35px rgba(40, 24, 34, 0.06);
                    overflow: hidden;
                    border: 1px solid rgba(94, 54, 72, 0.08);
                }

                .hero-layout {
                    display: grid;
                    grid-template-columns: 30% 70%;
                    min-height: 440px;
                    background: #fff;
                }

                .hero-copy {
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    padding: 34px 18px 30px 38px;
                    background: #fff;
                }

                .hero-copy h1 {
                    margin: 0 0 16px;
                    font-size: clamp(2.7rem, 3vw, 4.1rem);
                    line-height: 0.95;
                    letter-spacing: -0.06em;
                    color: #1f1f1f;
                    font-weight: 500;
                    font-family: Georgia, "Times New Roman", serif;
                }

                .hero-copy h1 .heart {
                    color: #E95B95;
                    font-size: 0.8em;
                    letter-spacing: 0;
                }

                .hero-copy p {
                    margin: 0 0 22px;
                    max-width: 290px;
                    font-size: 1.05rem;
                    line-height: 1.55;
                    color: #51464b;
                }

                .hero-button {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    padding: 12px 26px;
                    border-radius: 999px;
                    background: #E95B95;
                    color: #fff;
                    text-transform: uppercase;
                    text-decoration: none;
                    letter-spacing: 0.08em;
                    font-weight: 700;
                    font-size: 0.74rem;
                    transition: all 0.25s ease;
                    box-shadow: 0 12px 24px rgba(233, 91, 149, 0.22);
                }

                .hero-button:hover {
                    background: #d64f86;
                    transform: translateY(-1px);
                    box-shadow: 0 15px 28px rgba(233, 91, 149, 0.28);
                }

                .hero-media {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: linear-gradient(135deg, #fff8fb 0%, #fbe5ee 100%);
                    padding: 18px 28px 18px 12px;
                }

                .hero-image-wrap {
                    position: relative;
                    width: 100%;
                    height: 100%;
                    min-height: 390px;
                    max-height: 440px;
                    border-radius: 26px;
                    overflow: hidden;
                    background: #f6edf1;
                    box-shadow: 0 14px 28px rgba(215, 164, 183, 0.18);
                }

                .hero-image-wrap img {
                    width: 100%;
                    height: 100%;
                    display: block;
                    object-fit: cover;
                    object-position: center;
                }

                @media (max-width: 991px) {
                    .hero-layout {
                        grid-template-columns: 32% 68%;
                    }
                }

                @media (max-width: 767px) {
                    .hero-luxury-wrap {
                        padding-top: 18px;
                    }

                    .hero-layout {
                        grid-template-columns: 1fr;
                    }

                    .hero-copy {
                        padding: 26px 22px 12px;
                    }

                    .hero-copy p {
                        max-width: 100%;
                    }

                    .hero-media {
                        padding: 0 12px 18px;
                    }

                    .hero-image-wrap {
                        min-height: 300px;
                        max-height: 340px;
                    }
                }
            `}</style>

            <div className="container px-3">
                <div className="hero-shell">
                    <div className="hero-layout">
                        <motion.div
                            className="hero-copy"
                            initial={{ opacity: 0, x: -22 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.55, ease: "easeOut" }}
                        >
                            <motion.h1
                                initial={{ opacity: 0, y: 18 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.08 }}
                            >
                                Tu estilo,
                                <br />
                                nuestras uñas <span className="heart">♥</span>
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, y: 18 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.16 }}
                            >
                                Diseños únicos para mujeres únicas.
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0, y: 18 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.24 }}
                            >
                                <Link to="/disenos" className="hero-button">
                                    Ver diseños
                                </Link>
                            </motion.div>
                        </motion.div>

                        <motion.div
                            className="hero-media"
                            initial={{ opacity: 0, x: 24 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7, ease: "easeOut", delay: 0.12 }}
                        >
                            <div className="hero-image-wrap">
                                <motion.img
                                    src={heroImage}
                                    alt="Uñas rosadas premium con joyería fina"
                                    loading="lazy"
                                    whileHover={{ scale: 1.04 }}
                                    transition={{ duration: 0.5, ease: "easeOut" }}
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default HeroLuxury;
