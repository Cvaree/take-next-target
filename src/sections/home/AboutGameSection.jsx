
import { ArrowRight } from 'lucide-react';

import FeatureBlock from '../../components/ui/FeatureBlock';

import Button from '../../components/ui/Button';

import { gameFeatures } from '../../data/gameFeatures';

import styles from './AboutGameSection.module.css';


export default function AboutGameSection() {

    return (

        <section

            className={`section ${styles.aboutSection}`}

            aria-labelledby="about-section-title"

        >

            <div className={`container ${styles.inner}`}>

                {/* Section heading */}

                <div className={styles.heading}>

                    <span className={styles.eyebrow}>
                        Discover the experience
                    </span>


                    <h2

                        id="about-section-title"

                        className={styles.title}

                    >

                        About the Game

                    </h2>


                    <span

                        className={styles.divider}

                        aria-hidden="true"

                    />

                </div>


                {/* Game features */}

                <div className={styles.features}>

                    {gameFeatures.map(feature => (

                        <FeatureBlock

                            key={feature.id}

                            feature={feature}

                        />

                    ))}

                </div>


                {/* Explore gameplay CTA */}

                <div className={styles.actions}>

                    <Button

                        to="/about-game"

                        variant="outline"

                        size="lg"

                    >

                        EXPLORE GAMEPLAY

                        <ArrowRight size={22} />

                    </Button>

                </div>

            </div>

        </section>

    );

}
