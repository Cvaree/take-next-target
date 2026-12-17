
import {
    Gamepad2,
    Box,
    Network,
    ClipboardCheck,
    ArrowRight,
    Users,
    Newspaper
} from 'lucide-react';

import PageBanner from '../components/ui/PageBanner';
import Button from '../components/ui/Button';
import NewsCard from '../components/news/NewsCard';

import { news } from '../data/news';

import {
    developmentAreas,
    roadmapStatuses,
    developmentRoadmap
} from '../data/devInfo';

import styles from './DevInfo.module.css';

import Reveal from '../components/animations/Reveal';


/* ==============================
   DEVELOPMENT ICONS
============================== */

const areaIcons = {
    gameplay: Gamepad2,
    'world-design': Box,
    multiplayer: Network,
    testing: ClipboardCheck
};


/* ==============================
   DEVELOPMENT NEWS
============================== */

const developmentArticles = news.filter(
    article =>
        article.category?.trim().toLowerCase() === 'development'
);

const displayedArticles = developmentArticles.slice(0, 3);

const developmentCategory =
    developmentArticles[0]?.category;

const developmentSearch = developmentCategory
    ? `?${new URLSearchParams({
        category: developmentCategory
    }).toString()}`
    : '';

const developmentNewsUrl = `/news${developmentSearch}`;


/* ==============================
   ROADMAP STATUS
============================== */

function getRoadmapStatus(status) {
    return Object.hasOwn(roadmapStatuses, status)
        ? roadmapStatuses[status]
        : roadmapStatuses.unknown;
}


/* ==============================
   DEV INFO PAGE
============================== */

export default function DevInfo() {
    return (
        <>
            {/* PAGE BANNER */}

            <PageBanner
                title="Developer Info"
                eyebrow="Behind the development"
                subtitle="Discover the journey behind Take Next Target."
                backgroundImage="/assets/artwork/promotional/dev-info-banner.webp"
                size="md"
            />

            {/* DEVELOPMENT OVERVIEW */}

            <section
                className={`section ${styles.overviewSection}`}
                aria-labelledby="development-overview-title"
            >
                <div className={`container ${styles.overviewGrid}`}>

                    <Reveal className={styles.overviewContent}>
                        <span className={styles.eyebrow}>
                            From concept to reality
                        </span>

                        <h2
                            id="development-overview-title"
                            className={styles.sectionTitle}
                        >
                            Building the Experience
                        </h2>

                        <span
                            className={styles.divider}
                            aria-hidden="true"
                        />

                        <p className={styles.intro}>
                            Every aspect of Take Next Target
                            contributes to the creation of a
                            competitive multiplayer experience.
                        </p>

                        <p className={styles.description}>
                            From gameplay systems and character
                            mechanics to environments and online
                            interaction, the development process
                            brings together creativity, technical
                            expertise and continuous refinement.
                        </p>

                        <div className={styles.developmentStatus}>
                            <span
                                className={styles.statusDot}
                                aria-hidden="true"
                            />
                            Game in Development
                        </div>
                    </Reveal>

                    <figure className={styles.preview}>
                        <img
                            src="/assets/images/collaborativework.webp"
                            alt="Take Next Target development preview"
                            loading="lazy"
                            decoding="async"
                        />
                        <figcaption className={styles.previewLabel}>
                            Development Preview
                        </figcaption>
                    </figure>

                </div>
            </section>

            {/* DEVELOPMENT AREAS */}

            <section
                className={`section ${styles.areasSection}`}
                aria-labelledby="development-areas-title"
            >
                <div className={`container ${styles.inner}`}>

                    <Reveal className={styles.heading}>
                        <span className={styles.eyebrow}>
                            Behind the experience
                        </span>

                        <h2
                            id="development-areas-title"
                            className={styles.sectionTitle}
                        >
                            Development Areas
                        </h2>

                        <span
                            className={styles.divider}
                            aria-hidden="true"
                        />

                        <p className={styles.description}>
                            Explore the key areas involved in
                            creating a multiplayer game.
                        </p>
                    </Reveal>

                    <Reveal
                        className={styles.areasGrid}
                        distance={16}
                        delay={0.08}
                    >
                        {developmentAreas.map(area => {
                            const Icon =
                                areaIcons[area.id] ?? Gamepad2;

                            return (
                                <article
                                    key={area.id}
                                    className={styles.areaCard}
                                >
                                    <div
                                        className={styles.iconBox}
                                        aria-hidden="true"
                                    >
                                        <Icon size={30} />
                                    </div>

                                    <h3 className={styles.cardTitle}>
                                        {area.title}
                                    </h3>

                                    <p className={styles.description}>
                                        {area.description}
                                    </p>
                                </article>
                            );
                        })}
                    </Reveal>

                </div>
            </section>

            {/* DEVELOPMENT ROADMAP */}

            <section
                className={`section ${styles.roadmapSection}`}
                aria-labelledby="roadmap-title"
            >
                <div className={`container ${styles.inner}`}>

                    <Reveal className={styles.heading}>
                        <span className={styles.eyebrow}>
                            The road ahead
                        </span>

                        <h2
                            id="roadmap-title"
                            className={styles.sectionTitle}
                        >
                            Development Roadmap
                        </h2>

                        <span
                            className={styles.divider}
                            aria-hidden="true"
                        />

                        <p className={styles.description}>
                            A high-level overview of development
                            and future milestone information.
                        </p>
                    </Reveal>

                    <ol className={styles.roadmap}>
                        {developmentRoadmap.map((milestone, index) => {
                            const status = getRoadmapStatus(
                                milestone.status
                            );

                            return (
                                <li
                                    key={milestone.id}
                                    className={styles.roadmapItem}
                                    style={{
                                        '--status-color': status.color
                                    }}
                                >
                                    <div
                                        className={styles.roadmapMarker}
                                        aria-hidden="true"
                                    >
                                        {String(index + 1).padStart(2, '0')}
                                    </div>

                                    <article className={styles.roadmapCard}>
                                        <div className={styles.roadmapHeader}>
                                            <h3 className={styles.cardTitle}>
                                                {milestone.title}
                                            </h3>

                                            <span
                                                className={styles.milestoneStatus}
                                            >
                                                <span
                                                    className={styles.statusDot}
                                                    aria-hidden="true"
                                                />
                                                {status.label}
                                            </span>
                                        </div>

                                        <p className={styles.description}>
                                            {milestone.description}
                                        </p>
                                    </article>
                                </li>
                            );
                        })}
                    </ol>

                    <p className={styles.note}>
                        This roadmap is a general development
                        overview, not a confirmed release schedule.
                        Milestone details are subject to official
                        announcements.
                    </p>

                </div>
            </section>

            {/* DEVELOPMENT UPDATES */}

            <section
                className={`section ${styles.updatesSection}`}
                aria-labelledby="development-updates-title"
            >
                <div className={`container ${styles.inner}`}>

                    <Reveal className={styles.heading}>
                        <span className={styles.eyebrow}>
                            Follow the progress
                        </span>

                        <h2
                            id="development-updates-title"
                            className={styles.sectionTitle}
                        >
                            Development Updates
                        </h2>

                        <span
                            className={styles.divider}
                            aria-hidden="true"
                        />

                        <p className={styles.description}>
                            Explore development previews and
                            information about Take Next Target.
                        </p>
                    </Reveal>

                    {displayedArticles.length > 0 ? (
                        <Reveal
                            className={styles.updatesGrid}
                            distance={16}
                            delay={0.08}
                        >
                            {displayedArticles.map(article => (
                                <NewsCard
                                    key={article.slug}
                                    article={article}
                                    archiveSearch={developmentSearch}
                                />
                            ))}
                        </Reveal>
                    ) : (
                        <Reveal
                            className={styles.emptyState}
                            distance={16}
                        >
                            <Newspaper
                                size={48}
                                aria-hidden="true"
                            />

                            <h3 className={styles.cardTitle}>
                                No Development Updates Yet
                            </h3>

                            <p className={styles.description}>
                                Development articles will appear
                                here when available.
                            </p>
                        </Reveal>
                    )}

                    <div className={styles.updateActions}>
                        <Button
                            to={developmentNewsUrl}
                            variant="outline"
                            size="lg"
                        >
                            {developmentArticles.length > 0
                                ? 'VIEW DEVELOPMENT UPDATES'
                                : 'EXPLORE NEWS'}

                            <ArrowRight size={20} />
                        </Button>
                    </div>

                </div>
            </section>

            {/* FOLLOW THE JOURNEY */}

            <section
                className={`section ${styles.journeySection}`}
                aria-labelledby="dev-journey-title"
            >
                <div className="container">

                    <Reveal
                        className={styles.journeyPanel}
                        distance={16}
                    >

                        <Users
                            size={48}
                            strokeWidth={1.5}
                            aria-hidden="true"
                            className={styles.journeyIcon}
                        />

                        <span className={styles.eyebrow}>
                            Be part of the experience
                        </span>

                        <h2
                            id="dev-journey-title"
                            className={styles.sectionTitle}
                        >
                            Follow the Journey
                        </h2>

                        <span
                            className={styles.divider}
                            aria-hidden="true"
                        />

                        <p className={styles.description}>
                            Explore the Take Next Target community
                            and discover the people contributing
                            to the project.
                        </p>

                        <div className={styles.journeyActions}>
                            <Button
                                to="/community"
                                variant="primary"
                                size="lg"
                            >
                                EXPLORE COMMUNITY
                                <ArrowRight size={20} />
                            </Button>

                            <Button
                                to="/credits"
                                variant="outline"
                                size="lg"
                            >
                                MEET THE TEAM
                                <ArrowRight size={20} />
                            </Button>
                        </div>

                    </Reveal>

                </div>
            </section>
        </>
    );
}
