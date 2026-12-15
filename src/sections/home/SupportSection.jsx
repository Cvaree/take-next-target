
import {
    motion as Motion,
    useReducedMotion
} from 'motion/react';

import { ArrowRight } from 'lucide-react';

import Button from '../../components/ui/Button';

import styles from './SupportSection.module.css';


const patreonUrl = null;


export default function SupportSection() {

    const shouldReduceMotion = useReducedMotion();


    return (

        <section

            id="future"

            className={`section ${styles.supportSection}`}

            aria-labelledby="support-section-title"

        >

            <div className="container">

                <Motion.div

                    className={styles.panel}

                    variants={{
                        hidden: {
                            opacity: 0,
                            y: 35
                        },

                        visible: {
                            opacity: 1,
                            y: 0
                        }
                    }}

                    initial={shouldReduceMotion ? false : 'hidden'}

                    whileInView="visible"

                    viewport={{
                        once: true,
                        amount: 0.15,
                        margin: '0px 0px -60px 0px'
                    }}

                    transition={{
                        duration: shouldReduceMotion ? 0 : 0.7,
                        ease: [0.16, 1, 0.3, 1]
                    }}

                >

                    {/* Support content */}

                    <div className={styles.content}>

                        <span className={styles.eyebrow}>

                            Be part of the journey

                        </span>


                        <h2

                            id="support-section-title"

                            className={styles.title}

                        >

                            Support Development

                        </h2>


                        <span

                            className={styles.divider}

                            aria-hidden="true"

                        />


                        <p className={styles.description}>

                            Help shape the future of Take Next
                            Target. Follow the development,
                            share your feedback and support
                            the project as it moves forward.

                        </p>


                        {/* Support actions */}

                        <div className={styles.actions}>

                            <Button

                                variant="primary"

                                size="lg"

                                href={patreonUrl || undefined}

                                disabled={!patreonUrl}

                                target={
                                    patreonUrl
                                        ? '_blank'
                                        : undefined
                                }

                                rel={
                                    patreonUrl
                                        ? 'noopener noreferrer'
                                        : undefined
                                }

                            >

                                <img

                                    src="/assets/logos/Patreon_logomark_2023.svg.png"

                                    alt=""

                                    className={styles.patreonIcon}

                                />

                                SUPPORT ON PATREON

                            </Button>


                            <Button

                                variant="outline"

                                size="lg"

                                to="/community"

                            >

                                EXPLORE COMMUNITY

                                <ArrowRight size={20} />

                            </Button>

                        </div>


                        {!patreonUrl && (

                            <p className={styles.supportNote}>

                                Patreon support is not
                                available yet.

                            </p>

                        )}

                    </div>


                    {/* Decorative brand visual */}

                    <div

                        className={styles.visual}

                        aria-hidden="true"

                    >

                        <div className={styles.glow} />


                        <div className={styles.outerRing} />


                        <Motion.div

                            className={styles.middleRing}

                            variants={{
                                hidden: {
                                    opacity: 0,
                                    scale: 0.88,
                                    rotate: -35
                                },

                                visible: {
                                    opacity: 0.45,
                                    scale: 1,
                                    rotate: 0
                                }
                            }}

                            transition={{
                                duration: shouldReduceMotion ? 0 : 0.85,
                                delay: shouldReduceMotion ? 0 : 0.12,
                                ease: [0.16, 1, 0.3, 1]
                            }}

                        />


                        <div className={styles.innerRing} />


                        <Motion.div

                            className={styles.logoContainer}

                            variants={{
                                hidden: {
                                    opacity: 0.4,
                                    scale: 0.94
                                },

                                visible: {
                                    opacity: 1,
                                    scale: 1
                                }
                            }}

                            transition={{
                                duration: shouldReduceMotion ? 0 : 0.65,
                                delay: shouldReduceMotion ? 0 : 0.18,
                                ease: [0.16, 1, 0.3, 1]
                            }}

                        >

                            <img

                                src="/assets/logos/TakeNextLogo.png"

                                alt=""

                                loading="lazy"

                                decoding="async"

                                className={styles.logo}

                            />

                        </Motion.div>


                        <span className={styles.markerLeft} />

                        <span className={styles.markerRight} />

                    </div>

                </Motion.div>

            </div>

        </section>

    );

}
