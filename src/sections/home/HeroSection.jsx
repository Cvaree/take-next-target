
import { useRef } from 'react';

import {
    motion as Motion,
    useScroll,
    useTransform,
    useReducedMotion
} from 'motion/react';

import { ArrowRight } from 'lucide-react';

import Button from '../../components/ui/Button';

import styles from './HeroSection.module.css';


const contentVariants = {

    hidden: {},

    visible: {
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.2
        }
    }

};


const itemVariants = {

    hidden: {
        opacity: 0,
        y: 35
    },

    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.7,
            ease: [0.16, 1, 0.3, 1]
        }
    }

};


const reducedItemVariants = {

    hidden: {
        opacity: 1,
        y: 0
    },

    visible: {
        opacity: 1,
        y: 0
    }

};


export default function HeroSection() {

    const heroRef = useRef(null);

    const shouldReduceMotion = useReducedMotion();


    // Scroll progress

    const { scrollYProgress } = useScroll({

        target: heroRef,

        offset: ['start start', 'end start']

    });


    // Background animation

    const backgroundScale = useTransform(

        scrollYProgress,

        [0, 1],

        [1.12, 1]

    );


    const activeItemVariants = shouldReduceMotion
        ? reducedItemVariants
        : itemVariants;


    return (

        <section
            ref={heroRef}
            className={styles.hero}
            aria-labelledby="hero-title"
        >

            {/* Background image */}

            <Motion.img

                src="/assets/images/backgroundbanner.jpeg"

                alt=""

                className={styles.backgroundImage}

                fetchPriority="high"

                style={{
                    scale: shouldReduceMotion
                        ? 1
                        : backgroundScale
                }}

            />


            {/* Background overlays */}

            <div
                className={styles.overlay}
                aria-hidden="true"
            />

            <div
                className={styles.bottomOverlay}
                aria-hidden="true"
            />


            {/* Hero content */}

            <div className={`container ${styles.heroInner}`}>

                <Motion.div

                    className={styles.content}

                    variants={contentVariants}

                    initial={
                        shouldReduceMotion
                            ? false
                            : 'hidden'
                    }

                    animate="visible"

                >

                    {/* Animated logo */}

                    <div
                        className={styles.logo}
                        aria-hidden="true"
                    >

                        <Motion.img

                            src="/assets/images/ArrowBefore.png"

                            alt=""

                            className={styles.logoArrowFirst}

                            initial={
                                shouldReduceMotion
                                    ? false
                                    : { x: -100, opacity: 0 }
                            }

                            animate={{
                                x: 0,
                                opacity: 1
                            }}

                            transition={{
                                duration: shouldReduceMotion
                                    ? 0
                                    : 0.9,

                                ease: [0.16, 1, 0.3, 1]
                            }}

                        />


                        <Motion.img

                            src="/assets/images/ArrowBefore.png"

                            alt=""

                            className={styles.logoArrowSecond}

                            initial={
                                shouldReduceMotion
                                    ? false
                                    : { x: -100, opacity: 0 }
                            }

                            animate={{
                                x: 0,
                                opacity: 1
                            }}

                            transition={{
                                duration: shouldReduceMotion
                                    ? 0
                                    : 0.7,

                                delay: shouldReduceMotion
                                    ? 0
                                    : 0.1,

                                ease: [0.16, 1, 0.3, 1]
                            }}

                        />

                    </div>


                    {/* Eyebrow */}

                    <Motion.span

                        className={styles.eyebrow}

                        variants={activeItemVariants}

                    >

                        Team-based multiplayer action

                    </Motion.span>


                    {/* Main heading */}

                    <Motion.h1

                        id="hero-title"

                        className={styles.title}

                        variants={activeItemVariants}

                    >

                        Take Next Target

                    </Motion.h1>


                    {/* Game description */}

                    <Motion.p

                        className={styles.description}

                        variants={activeItemVariants}

                    >

                        Battle alongside your team against three
                        others in an explosive multiplayer game
                        set in the hottest parts of Nevada.
                        Avoid players carrying the bomb, pass it
                        on before the timer runs out, and be the
                        last team standing.

                    </Motion.p>


                    {/* Hero actions */}

                    <Motion.div

                        className={styles.actions}

                        variants={activeItemVariants}

                    >

                        <Button
                            to="/about-game"
                            variant="primary"
                            size="lg"
                        >

                            EXPLORE THE GAME

                            <ArrowRight size={22} />

                        </Button>

                    </Motion.div>

                </Motion.div>

            </div>

        </section>

    );

}
