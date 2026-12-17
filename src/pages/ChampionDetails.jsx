
import { useEffect, useRef, useState } from 'react';
import { useParams, useLocation, Link } from 'react-router';
import AbilitySelector from '../components/champions/AbilitySelector';

import {
    ArrowLeft,
    UserRound,
    UserRoundX
} from 'lucide-react';

import Button from '../components/ui/Button';
import ChampionNavigation from '../components/champions/ChampionNavigation';

import { champions } from '../data/champions';

import styles from './ChampionDetails.module.css';

import Reveal from '../components/animations/Reveal';


/* CHAMPION ARTWORK */

function HeroArtwork({ champion }) {
    const [failedImages, setFailedImages] = useState([]);

    const imageSources = [
        champion.media?.hero,
        champion.media?.portrait
    ];

    const artwork = imageSources.find(
        source => source && !failedImages.includes(source)
    );

    return (
        <Reveal
            className={styles.heroArtwork}
            direction="up"
            distance={24}
            duration={0.6}
        >
            <div className={styles.outerRing} aria-hidden="true" />
            <div className={styles.innerRing} aria-hidden="true" />

            <span
                className={styles.artworkInitial}
                aria-hidden="true"
            >
                {champion.name.charAt(0)}
            </span>

            {artwork ? (
                <img
                    src={artwork}
                    alt={`${champion.name} character artwork`}
                    className={styles.heroImage}
                    decoding="async"
                    loading="eager"
                    fetchPriority="high"
                    onError={() =>
                        setFailedImages(previous => [
                            ...previous,
                            artwork
                        ])
                    }
                />
            ) : (
                <>
                    <UserRound
                        className={styles.fallbackIcon}
                        strokeWidth={1.2}
                        aria-hidden="true"
                    />

                    <span className={styles.artworkNote}>
                        Artwork Pending
                    </span>
                </>
            )}
            {artwork && champion.media?.imageType === 'concept' && (
                <span className={styles.artworkLabel}>
                    Concept Artwork
                </span>
            )}
        </Reveal>
    );
}


/* CHAMPION DETAILS PAGE */

export default function ChampionDetails() {
    const { slug } = useParams();
    const { search } = useLocation();

    const headingRef = useRef(null);

    const championIndex = champions.findIndex(
        item => item.slug === slug
    );

    const champion = champions[championIndex];

    const rosterUrl = `/champions${search}`;


    /* SCROLL AND FOCUS ON CHAMPION CHANGE */

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: 'instant'
        });

        headingRef.current?.focus({
            preventScroll: true
        });
    }, [slug]);


    /* CHAMPION NOT FOUND */

    if (!champion) {
        return (
            <section className={`section ${styles.notFoundSection}`}>
                <div className={`container ${styles.notFound}`}>

                    <UserRoundX
                        size={64}
                        strokeWidth={1.4}
                        aria-hidden="true"
                    />

                    <span className={styles.eyebrow}>
                        Champion unavailable
                    </span>

                    <h1
                        ref={headingRef}
                        tabIndex={-1}
                        className={styles.sectionTitle}
                    >
                        Champion Not Found
                    </h1>

                    <p className={styles.description}>
                        The requested champion could not be found.
                        Explore the roster to discover available
                        character profiles.
                    </p>

                    <Button
                        to={rosterUrl}
                        variant="primary"
                        size="lg"
                    >
                        <ArrowLeft size={20} />
                        BACK TO CHAMPIONS
                    </Button>

                </div>
            </section>
        );
    }


    return (
        <>
            {/* CHAMPION HERO */}

            <section
                className={styles.heroSection}
                style={{
                    '--champion-accent-rgb':
                        champion.theme?.accentRgb ?? '245 166 35'
                }}
                aria-labelledby="champion-name"
            >
                <div className={`container ${styles.heroContainer}`}>

                    <div className={styles.topBar}>
                        <Link
                            to={rosterUrl}
                            className={styles.backLink}
                        >
                            <ArrowLeft size={20} aria-hidden="true" />
                            Back to Champions
                        </Link>

                        <span className={styles.position}>
                            {String(championIndex + 1).padStart(2, '0')}
                            {' / '}
                            {String(champions.length).padStart(2, '0')}
                        </span>
                    </div>

                    <div className={styles.heroGrid}>

                        <div className={styles.heroContent}>
                            <span className={styles.eyebrow}>
                                Champion Profile
                            </span>

                            {champion.role && (
                                <span className={styles.role}>
                                    {champion.role}
                                </span>
                            )}

                            <h1
                                id="champion-name"
                                ref={headingRef}
                                tabIndex={-1}
                                className={styles.championName}
                            >
                                {champion.name}
                            </h1>

                            <span
                                className={styles.divider}
                                aria-hidden="true"
                            />

                            <p className={styles.heroDescription}>
                                {champion.description}
                            </p>

                            {champion.isPreview && (
                                <span className={styles.previewLabel}>
                                    Early Development Preview
                                </span>
                            )}
                        </div>

                        <HeroArtwork
                            key={champion.id}
                            champion={champion}
                        />

                    </div>
                </div>
            </section>


            {/* CHAMPION NAVIGATION */}

            <section className={styles.navigationSection}>
                <div className="container">
                    <ChampionNavigation
                        champions={champions}
                        activeSlug={champion.slug}
                        rosterSearch={search}
                    />
                </div>
            </section>


            {/* OPTIONAL CHARACTER INFORMATION */}

            {(champion.biography || champion.playstyle) && (
                <section
                    className={`section ${styles.informationSection}`}
                    aria-labelledby="champion-information-title"
                >
                    <div className={`container ${styles.inner}`}>
                        <h2
                            id="champion-information-title"
                            className={styles.sectionTitle}
                        >
                            About {champion.name}
                        </h2>

                        {champion.biography && (
                            <article className={styles.infoCard}>
                                <h3 className={styles.cardTitle}>
                                    Character Background
                                </h3>

                                <p className={styles.description}>
                                    {champion.biography}
                                </p>
                            </article>
                        )}

                        {champion.playstyle && (
                            <article className={styles.infoCard}>
                                <h3 className={styles.cardTitle}>
                                    Playstyle
                                </h3>

                                <p className={styles.description}>
                                    {champion.playstyle}
                                </p>
                            </article>
                        )}
                    </div>
                </section>
            )}


            {/* INTERACTIVE ABILITIES */}

            <section
                className={`section ${styles.abilitiesSection}`}
                aria-labelledby="champion-abilities-title"
            >
                <div className={`container ${styles.inner}`}>

                    <Reveal className={styles.heading}>
                        <span className={styles.eyebrow}>
                            Master your champion
                        </span>

                        <h2
                            id="champion-abilities-title"
                            className={styles.sectionTitle}
                        >
                            Abilities
                        </h2>

                        <span
                            className={styles.divider}
                            aria-hidden="true"
                        />
                    </Reveal>

                    <AbilitySelector
                        key={champion.id}
                        abilities={champion.abilities}
                    />

                    {champion.isPreview && (
                        <p className={styles.developmentNote}>
                            Character information is based on early
                            development material and is subject to change.
                        </p>
                    )}

                    <div className={styles.bottomActions}>
                        <Button
                            to={rosterUrl}
                            variant="outline"
                            size="lg"
                        >
                            <ArrowLeft size={20} />
                            BACK TO CHAMPIONS
                        </Button>
                    </div>

                </div>
            </section>

        </>
    );
}
