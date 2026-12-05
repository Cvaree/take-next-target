
import { useState } from 'react';
import { UserRound, ArrowUpRight } from 'lucide-react';

import styles from './ChampionCard.module.css';


export default function ChampionCard({ champion, position }) {

    const portrait = champion.media?.portrait;

    const [failedPortrait, setFailedPortrait] = useState(null);

    const hasPortrait = Boolean(
        portrait && portrait !== failedPortrait
    );

    return (
        <article className={styles.card}>

            {/* CHARACTER PORTRAIT */}

            <div className={styles.media}>

                <span
                    className={styles.backgroundNumber}
                    aria-hidden="true"
                >
                    {String(position).padStart(2, '0')}
                </span>

                {hasPortrait ? (

                    <img
                        src={portrait}
                        alt={champion.name}
                        className={styles.portrait}
                        loading="lazy"
                        decoding="async"
                        onError={() => setFailedPortrait(portrait)}
                    />

                ) : (

                    <div className={styles.fallback}>

                        <div
                            className={styles.outerRing}
                            aria-hidden="true"
                        />

                        <div
                            className={styles.innerRing}
                            aria-hidden="true"
                        />

                        <span
                            className={styles.initial}
                            aria-hidden="true"
                        >
                            {champion.name.charAt(0)}
                        </span>

                        <UserRound
                            strokeWidth={1.2}
                            className={styles.fallbackIcon}
                            aria-hidden="true"
                        />

                        <span className={styles.fallbackLabel}>
                            Artwork Pending
                        </span>

                    </div>

                )}

                {champion.isPreview && (

                    <span className={styles.previewLabel}>
                        Early Preview
                    </span>

                )}

            </div>


            {/* CHARACTER INFORMATION */}

            <div className={styles.content}>

                <div className={styles.identity}>

                    {champion.role && (

                        <span className={styles.role}>
                            {champion.role}
                        </span>

                    )}

                    <h3 className={styles.name}>
                        {champion.name}
                    </h3>

                    <span
                        className={styles.divider}
                        aria-hidden="true"
                    />

                </div>

                {champion.description && (

                    <p className={styles.description}>
                        {champion.description}
                    </p>

                )}

                <div className={styles.cardFooter}>

                    <span className={styles.profileLabel}>
                        Profile Coming Soon
                    </span>

                    <ArrowUpRight
                        size={18}
                        aria-hidden="true"
                    />

                </div>

            </div>

        </article>
    );

}
