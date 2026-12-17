
import { useState } from 'react';

import {
    motion as Motion,
    useReducedMotion
} from 'motion/react';

import { Play, Square } from 'lucide-react';

import styles from './FeatureBlock.module.css';


const revealVariants = {

    hidden: {
        opacity: 0,
        y: 40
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


export default function FeatureBlock({ feature }) {

    const [isPlaying, setIsPlaying] = useState(false);

    const shouldReduceMotion = useReducedMotion();


    const {

        number,
        eyebrow,
        title,
        description,
        image,
        imageType,
        imageAlt,
        animation,
        reversed = false

    } = feature;


    const blockClassName = [

        styles.block,

        reversed ? styles.reversed : ''

    ].filter(Boolean).join(' ');


    const currentImage = isPlaying && animation
        ? animation
        : image;


    return (

        <Motion.article

            className={blockClassName}

            variants={revealVariants}

            initial={
                shouldReduceMotion
                    ? false
                    : 'hidden'
            }

            whileInView="visible"

            viewport={{
                once: true,
                amount: 0.15
            }}

        >

            {/* Feature media */}

            <div className={styles.media}>

                <div className={styles.imageWrapper}>

                    <picture className={styles.imagePicture}>
                        {!isPlaying && feature.mobileImage && (
                            <source
                                media="(max-width: 767px)"
                                srcSet={feature.mobileImage}
                            />
                        )}
                        <img

                            src={currentImage}

                            alt={imageAlt}

                            loading="lazy"

                            decoding="async"

                            className={styles.image}

                        />
                    </picture>


                    <span className={styles.previewLabel}>
                        {imageType === 'concept' && !isPlaying
                            ? 'Concept Artwork'
                            : 'Development Preview'
                        }
                    </span>


                    {animation && (

                        <button

                            type="button"

                            className={styles.animationButton}

                            onClick={() => {
                                setIsPlaying(
                                    previous => !previous
                                );
                            }}

                            aria-label={
                                isPlaying
                                    ? 'Stop character preview'
                                    : 'Play character preview'
                            }

                        >

                            {isPlaying
                                ? <Square size={18} />
                                : <Play size={18} />
                            }

                            <span>
                                {isPlaying
                                    ? 'STOP PREVIEW'
                                    : 'PLAY PREVIEW'
                                }
                            </span>

                        </button>

                    )}

                </div>

            </div>


            {/* Feature content */}

            <div className={styles.content}>

                <div className={styles.metadata}>

                    <span className={styles.number}>
                        {number}
                    </span>

                    <span

                        className={styles.separator}

                        aria-hidden="true"

                    />

                    <span className={styles.eyebrow}>
                        {eyebrow}
                    </span>

                </div>


                <h3 className={styles.title}>
                    {title}
                </h3>


                <span

                    className={styles.divider}

                    aria-hidden="true"

                />


                <p className={styles.description}>
                    {description}
                </p>

            </div>

        </Motion.article>

    );

}
