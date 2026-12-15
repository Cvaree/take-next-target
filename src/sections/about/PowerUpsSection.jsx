
import { useState } from 'react';

import {
    motion as Motion,
    useReducedMotion
} from 'motion/react';

import {
    Zap,
    Timer,
    Move
} from 'lucide-react';

import { powerUps } from '../../data/aboutGame';

import styles from './PowerUpsSection.module.css';

import Reveal from '../../components/animations/Reveal';


const powerUpIcons = {

    speed: Zap,

    cooldown: Timer,

    teleportation: Move

};


export default function PowerUpsSection() {

    const [activePowerUp, setActivePowerUp] =
        useState(powerUps[0].id);

    const shouldReduceMotion = useReducedMotion();


    const selectedPowerUp = powerUps.find(
        powerUp => powerUp.id === activePowerUp
    ) ?? powerUps[0];


    const ActiveIcon = powerUpIcons[selectedPowerUp.id];


    return (

        <section

            className={`section ${styles.powerUpsSection}`}

            aria-labelledby="powerups-title"

        >

            <div className={`container ${styles.inner}`}>

                {/* Section heading */}

                <Reveal className={styles.heading}>

                    <span className={styles.eyebrow}>
                        Turn the tide
                    </span>

                    <h2 id="powerups-title"
                        className={styles.title}
                    >
                        Power-ups
                    </h2>

                    <span
                        className={styles.divider}
                        aria-hidden="true"
                    />

                    <p className={styles.intro}>

                        Discover the temporary advantages
                        that can influence your decisions
                        throughout the match.

                    </p>

                </Reveal>


                {/* Power-up selectors */}

                <div

                    className={styles.selectors}

                    role="group"

                    aria-label="Select a power-up"

                >

                    {powerUps.map(powerUp => {

                        const Icon = powerUpIcons[powerUp.id];

                        const isActive =
                            activePowerUp === powerUp.id;


                        return (

                            <button

                                key={powerUp.id}

                                type="button"

                                className={[
                                    styles.selector,

                                    isActive
                                        ? styles.activeSelector
                                        : ''

                                ].filter(Boolean).join(' ')}

                                aria-pressed={isActive}

                                onClick={() => {
                                    setActivePowerUp(powerUp.id);
                                }}

                            >

                                <Icon
                                    size={26}
                                    aria-hidden="true"
                                />

                                <span>
                                    {powerUp.title}
                                </span>

                            </button>

                        );

                    })}

                </div>


                {/* Selected power-up */}

                <Motion.div

                    key={`panel-${selectedPowerUp.id}`}

                    className={styles.panel}

                    initial={
                        shouldReduceMotion
                            ? false
                            : { opacity: 0, y: 8 }
                    }

                    animate={{
                        opacity: 1,
                        y: 0
                    }}

                    transition={{
                        duration: shouldReduceMotion ? 0 : 0.3,
                        ease: [0.16, 1, 0.3, 1]
                    }}

                >

                    <div

                        className={styles.content}

                        aria-live="polite"

                    >

                        <span className={styles.eyebrow}>

                            {selectedPowerUp.category}

                        </span>


                        <h3 className={styles.powerUpTitle}>

                            {selectedPowerUp.title}

                        </h3>


                        <p className={styles.description}>

                            {selectedPowerUp.description}

                        </p>


                        <div className={styles.tacticalInfo}>

                            <strong>
                                Tactical Use
                            </strong>

                            <p>
                                {selectedPowerUp.tacticalUse}
                            </p>

                        </div>

                    </div>


                    {/* Decorative visual */}

                    <div

                        className={styles.visual}

                        aria-hidden="true"

                    >

                        <div className={styles.outerRing} />

                        <div className={styles.innerRing} />

                        <ActiveIcon

                            className={styles.activeIcon}

                            strokeWidth={1.4}

                        />

                    </div>

                </Motion.div>


                {/* Selected power-up artwork */}

                <Motion.figure

                    key={`artwork-${selectedPowerUp.id}`}

                    className={styles.preview}

                    initial={
                        shouldReduceMotion
                            ? false
                            : { opacity: 0 }
                    }

                    animate={{ opacity: 1 }}

                    transition={{
                        duration: shouldReduceMotion ? 0 : 0.3,
                        ease: [0.16, 1, 0.3, 1]
                    }}

                >

                    <img
                        src={selectedPowerUp.image}
                        alt={selectedPowerUp.alt}
                        loading="lazy"
                        decoding="async"
                    />

                    {selectedPowerUp.imageType === 'concept' && (
                        <span className={styles.previewLabel}>
                            Concept Artwork
                        </span>
                    )}

                    <figcaption>
                        {selectedPowerUp.title} — Power-up Preview
                    </figcaption>

                </Motion.figure>


                <p className={styles.note}>

                    Power-up mechanics and visual materials
                    are subject to change during development.

                </p>

            </div>

        </section>

    );

}
