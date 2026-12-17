
import {
    motion as Motion,
    useReducedMotion
} from 'motion/react';

import { ArrowUpRight } from 'lucide-react';

import Button from '../../components/ui/Button';

import { platforms } from '../../data/platforms';

import styles from './WishlistSection.module.css';


export default function WishlistSection() {

    const shouldReduceMotion = useReducedMotion();

    const platformList = Object.values(platforms);


    return (

        <section

            id="wishlist"

            className={`section ${styles.wishlistSection}`}

            aria-labelledby="wishlist-section-title"

        >

            <div className="container">

                <Motion.div

                    className={styles.panel}

                    initial={
                        shouldReduceMotion
                            ? false
                            : {
                                opacity: 0,
                                y: 35
                            }
                    }

                    whileInView={{
                        opacity: 1,
                        y: 0
                    }}

                    viewport={{
                        once: true,
                        amount: 0.15
                    }}

                    transition={{
                        duration: shouldReduceMotion
                            ? 0
                            : 0.7,

                        ease: [0.16, 1, 0.3, 1]
                    }}

                >

                    {/* Game cover */}

                    <div className={styles.media}>

                        <img

                            src="/assets/artwork/promotional/wishlist-artwork.webp"

                            alt="Take Next Target promotional concept artwork"

                            loading="lazy"

                            decoding="async"

                            className={styles.coverImage}

                        />


                        <div

                            className={styles.mediaOverlay}

                            aria-hidden="true"

                        />


                        <span className={styles.previewLabel}>

                            Concept Artwork

                        </span>

                    </div>


                    {/* Wishlist content */}

                    <div className={styles.content}>

                        <span className={styles.eyebrow}>

                            Get ready for the action

                        </span>


                        <h2

                            id="wishlist-section-title"

                            className={styles.title}

                        >

                            Your Next Target Awaits

                        </h2>


                        <span

                            className={styles.divider}

                            aria-hidden="true"

                        />


                        <p className={styles.description}>

                            Follow the development of Take
                            Next Target and stay up to date
                            with future platform
                            announcements.

                        </p>


                        {/* Platforms */}

                        <ul className={styles.platforms}>

                            {platformList.map(platform => (

                                <li

                                    key={platform.id}

                                    className={styles.platformCard}

                                >

                                    <div
                                        className={styles.platformInfo}
                                    >

                                        <img

                                            src={platform.icon}

                                            alt=""

                                            loading="lazy"

                                            className={styles.platformIcon}

                                        />


                                        <div
                                            className={styles.platformDetails}
                                        >

                                            <h3
                                                className={styles.platformName}
                                            >

                                                {platform.name}

                                            </h3>


                                            <span
                                                className={styles.platformStatus}
                                            >

                                                {platform.url
                                                    ? 'Visit store page'
                                                    : 'Store link unavailable'}

                                            </span>

                                        </div>

                                    </div>


                                    <Button

                                        variant={
                                            platform.id === 'steam'
                                                ? 'primary'
                                                : 'secondary'
                                        }

                                        size="sm"

                                        fullWidth

                                        href={
                                            platform.url || undefined
                                        }

                                        disabled={!platform.url}

                                        target={
                                            platform.url
                                                ? '_blank'
                                                : undefined
                                        }

                                        rel={
                                            platform.url
                                                ? 'noopener noreferrer'
                                                : undefined
                                        }

                                        aria-label={
                                            `${platform.actionLabel} on ${platform.name}`
                                        }

                                    >

                                        {platform.actionLabel}

                                        <ArrowUpRight size={18} />

                                    </Button>

                                </li>

                            ))}

                        </ul>


                        {platformList.every(platform => !platform.url) && (

                            <p className={styles.availabilityNote}>

                                Platform availability is not
                                yet confirmed.

                            </p>

                        )}

                    </div>

                </Motion.div>

            </div>

        </section>

    );

}
