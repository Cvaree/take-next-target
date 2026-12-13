
import { useState } from 'react';
import {
    motion as Motion,
    useReducedMotion
} from 'motion/react';

import {
    Shield,
    Zap,
    Target,
    CircleHelp,
    Film,
    Timer,
    Clock,
    Ruler
} from 'lucide-react';

import { abilityTypes } from '../../data/champions';

import styles from './AbilitySelector.module.css';


/* ABILITY TYPE CONFIGURATION */

const abilityIcons = {
    passive: Shield,
    tactical: Zap,
    ultimate: Target,
    unconfirmed: CircleHelp
};

function getAbilityCategory(ability) {
    return abilityTypes.some(type => type.id === ability.type)
        ? ability.type
        : 'unconfirmed';
}

function getAbilityCategories(abilities) {
    const categories = abilityTypes.map(type => ({
        ...type,
        abilities: abilities.filter(
            ability => getAbilityCategory(ability) === type.id
        )
    }));

    const unconfirmedAbilities = abilities.filter(
        ability => getAbilityCategory(ability) === 'unconfirmed'
    );

    if (unconfirmedAbilities.length > 0) {
        categories.push({
            id: 'unconfirmed',
            label: 'Unconfirmed',
            abilities: unconfirmedAbilities
        });
    }

    return categories;
}


/* ABILITY ICON */

function AbilityIcon({ ability }) {
    const [failedIcon, setFailedIcon] = useState(null);

    const Icon =
        abilityIcons[getAbilityCategory(ability)] ?? CircleHelp;

    const hasIcon =
        ability.icon && ability.icon !== failedIcon;

    return (
        <div className={styles.abilityIcon} aria-hidden="true">
            {hasIcon ? (
                <img
                    src={ability.icon}
                    alt=""
                    onError={() => setFailedIcon(ability.icon)}
                />
            ) : (
                <Icon size={34} strokeWidth={1.6} />
            )}
        </div>
    );
}


/* ABILITY STATISTICS */

function AbilityStats({ ability }) {
    const stats = [
        {
            id: 'cooldown',
            label: 'Cooldown',
            value: ability.cooldownSeconds,
            unit: 's',
            icon: Timer
        },
        {
            id: 'duration',
            label: 'Duration',
            value: ability.durationSeconds,
            unit: 's',
            icon: Clock
        },
        {
            id: 'range',
            label: 'Range',
            value: ability.rangeMeters,
            unit: 'm',
            icon: Ruler
        }
    ].filter(
        stat =>
            Number.isFinite(stat.value) &&
            stat.value >= 0
    );

    if (stats.length === 0) {
        return null;
    }

    return (
        <dl className={styles.statsGrid}>
            {stats.map(stat => {
                const Icon = stat.icon;

                return (
                    <div
                        key={stat.id}
                        className={styles.statCard}
                    >
                        <dt className={styles.statLabel}>
                            <Icon size={17} aria-hidden="true" />
                            {stat.label}
                        </dt>

                        <dd className={styles.statValue}>
                            {stat.value}
                            <span>{' '}{stat.unit}</span>
                        </dd>
                    </div>
                );
            })}
        </dl>
    );
}


/* ABILITY DEMONSTRATION */

function AbilityMedia({ ability }) {
    const [failedVideo, setFailedVideo] = useState(null);
    const [failedImage, setFailedImage] = useState(null);

    const hasVideo =
        ability.video && ability.video !== failedVideo;

    const hasImage =
        ability.image && ability.image !== failedImage;

    const isConceptArtwork =
        !hasVideo &&
        hasImage &&
        ability.imageType === 'concept';

    const mediaLabel = ability.name ?? 'Ability';

    return (
        <figure className={styles.mediaFigure}>

            <div className={styles.mediaPanel}>

                {hasVideo ? (
                    <video
                        key={ability.video}
                        src={ability.video}
                        controls
                        playsInline
                        preload="none"
                        aria-label={`${mediaLabel} demonstration`}
                        className={styles.abilityVideo}
                        onError={() => setFailedVideo(ability.video)}
                    />

                ) : hasImage ? (
                    <>
                        <img
                            src={ability.image}
                            alt={
                                isConceptArtwork
                                    ? 'Character ability concept artwork'
                                    : `${mediaLabel} visual preview`
                            }
                            className={styles.abilityImage}
                            loading="lazy"
                            decoding="async"
                            onError={() => setFailedImage(ability.image)}
                        />

                        {isConceptArtwork && (
                            <span className={styles.artworkLabel}>
                                Concept Artwork
                            </span>
                        )}
                    </>

                ) : (
                    <div className={styles.mediaFallback}>

                        <Film
                            size={48}
                            strokeWidth={1.4}
                            aria-hidden="true"
                        />

                        <span>Demonstration Unavailable</span>

                        <p>
                            Visual material will appear here
                            when available.
                        </p>

                    </div>
                )}

            </div>

            {isConceptArtwork && (
                <figcaption className={styles.mediaCaption}>
                    General ability concept.
                    Not an actual in-game demonstration.
                </figcaption>
            )}

        </figure>
    );
}


/* ABILITY DETAILS CARD */

function AbilityCard({ ability, category }) {
    return (
        <article className={styles.abilityCard}>
            <div className={styles.abilityContent}>
                <div className={styles.abilityHeader}>
                    <AbilityIcon ability={ability} />

                    <div className={styles.abilityIdentity}>
                        <span className={styles.eyebrow}>
                            {category.label}
                        </span>

                        <h3 className={styles.abilityTitle}>
                            {ability.name ?? 'Ability Preview'}
                        </h3>
                    </div>
                </div>

                {category.id === 'unconfirmed' && (
                    <p className={styles.note}>
                        The ability type has not been confirmed.
                    </p>
                )}

                {ability.description && (
                    <p className={styles.description}>
                        {ability.description}
                    </p>
                )}

                <AbilityStats ability={ability} />

                {ability.isPreview && (
                    <p className={styles.previewNote}>
                        Early development preview.
                        Final ability details are subject
                        to confirmation.
                    </p>
                )}
            </div>

            <AbilityMedia ability={ability} />
        </article>
    );
}


/* MAIN ABILITY SELECTOR */

export default function AbilitySelector({ abilities = [] }) {
    const shouldReduceMotion = useReducedMotion();

    const categories = getAbilityCategories(abilities);

    const [activeCategoryId, setActiveCategoryId] = useState(
        () => categories.find(
            category => category.abilities.length > 0
        )?.id ?? 'passive'
    );

    const activeCategory = categories.find(
        category => category.id === activeCategoryId
    ) ?? categories[0];

    return (
        <div className={styles.selector}>

            {/* CATEGORY SELECTOR */}

            <div
                className={styles.categoryGrid}
                role="group"
                aria-label="Select ability category"
            >
                {categories.map(category => {
                    const Icon =
                        abilityIcons[category.id] ?? CircleHelp;

                    const isActive =
                        category.id === activeCategory.id;

                    const count = category.abilities.length;

                    return (
                        <button
                            key={category.id}
                            type="button"
                            className={`${styles.categoryButton} ${
                                isActive
                                    ? styles.activeCategory
                                    : ''
                            }`}
                            aria-pressed={isActive}
                            onClick={() =>
                                setActiveCategoryId(category.id)
                            }
                        >
                            <Icon
                                size={32}
                                strokeWidth={1.6}
                                aria-hidden="true"
                            />

                            <span className={styles.categoryLabel}>
                                {category.label}
                            </span>

                            <span className={styles.categoryCount}>
                                {count === 0
                                    ? 'No details'
                                    : `${count} ${
                                        count === 1
                                            ? 'ability'
                                            : 'abilities'
                                    }`}
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* SELECTED ABILITY CONTENT */}

            <Motion.div
                key={activeCategory.id}
                className={styles.detailsPanel}
                initial={
                    shouldReduceMotion
                        ? false
                        : { opacity: 0, y: 8 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{
                    duration: shouldReduceMotion ? 0 : 0.25,
                    ease: [0.16, 1, 0.3, 1]
                }}
            >
                {activeCategory.abilities.length > 0 ? (
                    activeCategory.abilities.map(ability => (
                        <AbilityCard
                            key={ability.id}
                            ability={ability}
                            category={activeCategory}
                        />
                    ))
                ) : (
                    <div className={styles.emptyState}>
                        <CircleHelp
                            size={48}
                            strokeWidth={1.4}
                            aria-hidden="true"
                        />

                        <span className={styles.eyebrow}>
                            {activeCategory.label}
                        </span>

                        <h3 className={styles.abilityTitle}>
                            Details Coming Soon
                        </h3>

                        <p className={styles.description}>
                            Ability information will appear
                            here when confirmed.
                        </p>
                    </div>
                )}
            </Motion.div>
        </div>
    );
}
