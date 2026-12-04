
import {
    motion as Motion,
    useReducedMotion
} from 'motion/react';

import {
    Users,
    Timer,
    Trophy,
    ArrowRight,
    ArrowUpRight,
    Gamepad2,
    Newspaper,
    PlayCircle
} from 'lucide-react';

import PageBanner from '../components/ui/PageBanner';
import Button from '../components/ui/Button';

import PowerUpsSection from
    '../sections/about/PowerUpsSection';

import {
    gameStats,
    gameplaySteps,
    gameMechanics
} from '../data/aboutGame';

import { platforms } from '../data/platforms';

import styles from './AboutGame.module.css';


const gameplayIcons = {

    'team-up': Users,

    'pass-the-bomb': Timer,

    survive: Trophy

};


const trailerUrl = null;


const journeyItems = [

    {
        id: 'wishlist',

        title: 'Wishlist',

        description:
            'Follow future platform announcements and wishlist the game when the official store page becomes available.',

        icon: Gamepad2,

        href: platforms.steam.url,

        actionLabel: 'WISHLIST NOW',

        unavailableText: 'Store link unavailable'
    },

    {
        id: 'news',

        title: 'Latest News',

        description:
            'Explore development previews, game information and future announcements.',

        icon: Newspaper,

        to: '/news',

        actionLabel: 'EXPLORE NEWS'
    },

    {
        id: 'trailer',

        title: 'Official Trailer',

        description:
            'Discover the game through its official trailer when the promotional video becomes available.',

        icon: PlayCircle,

        href: trailerUrl,

        actionLabel: 'WATCH TRAILER',

        unavailableText: 'Trailer link unavailable'
    }

];


export default function AboutGame() {

    const shouldReduceMotion = useReducedMotion();


    function reveal(delay = 0) {

        return {

            initial: shouldReduceMotion
                ? false
                : {
                    opacity: 0,
                    y: 24
                },

            whileInView: {
                opacity: 1,
                y: 0
            },

            viewport: {
                once: true,
                amount: 0.15
            },

            transition: {

                duration: shouldReduceMotion
                    ? 0
                    : 0.6,

                delay: shouldReduceMotion
                    ? 0
                    : delay,

                ease: [0.16, 1, 0.3, 1]

            }

        };

    }


    return (

        <>

            {/* =========================
                PAGE BANNER
            ========================== */}

            <PageBanner

                title="About the Game"

                eyebrow="Discover the experience"

                subtitle="Four teams. One objective. Be the last team standing."

                backgroundImage="/assets/gallery/4.png"

                size="md"

            />


            {/* =========================
                GAMEPLAY OVERVIEW
            ========================== */}

            <section

                className={`section ${styles.overviewSection}`}

                aria-labelledby="gameplay-title"

            >

                <div className={`container ${styles.inner}`}>

                    {/* Game statistics */}

                    <div className={styles.statsGrid}>

                        {gameStats.map((stat, index) => (

                            <Motion.div

                                key={stat.id}

                                className={styles.statCard}

                                {...reveal(index * 0.08)}

                            >

                                <span className={styles.statValue}>

                                    {stat.value}

                                </span>

                                <span className={styles.statLabel}>

                                    {stat.label}

                                </span>

                            </Motion.div>

                        ))}

                    </div>


                    {/* Gameplay introduction */}

                    <Motion.div

                        className={styles.overviewGrid}

                        {...reveal()}

                    >

                        <div className={styles.overviewMedia}>

                            <img

                                src="/assets/images/gameplay.png"

                                alt="Early gameplay preview showing characters running through an outdoor environment"

                                loading="lazy"

                                decoding="async"

                            />

                            <span className={styles.previewLabel}>

                                Development Preview

                            </span>

                        </div>


                        <div className={styles.overviewContent}>

                            <span className={styles.eyebrow}>

                                The core experience

                            </span>


                            <h2

                                id="gameplay-title"

                                className={styles.sectionTitle}

                            >

                                Gameplay

                            </h2>


                            <span

                                className={styles.divider}

                                aria-hidden="true"

                            />


                            <p className={styles.description}>

                                Take Next Target is a team-based
                                multiplayer game set in the
                                landscapes of Nevada, where
                                four teams compete to survive.

                            </p>


                            <p className={styles.description}>

                                Avoid players carrying the bomb,
                                pass it before the timer expires
                                and coordinate with your
                                teammates to remain in the match.

                            </p>


                            <p className={styles.description}>

                                Every decision matters.
                                The last surviving team
                                wins the match.

                            </p>

                        </div>

                    </Motion.div>


                    {/* Gameplay steps */}

                    <div className={styles.heading}>

                        <span className={styles.eyebrow}>
                            Master the game
                        </span>

                        <h2 className={styles.sectionTitle}>
                            How It Works
                        </h2>

                        <span
                            className={styles.divider}
                            aria-hidden="true"
                        />

                    </div>


                    <ol className={styles.stepsGrid}>

                        {gameplaySteps.map((step, index) => {

                            const Icon =
                                gameplayIcons[step.id];


                            return (

                                <Motion.li

                                    key={step.id}

                                    className={styles.stepCard}

                                    {...reveal(index * 0.08)}

                                >

                                    <div className={styles.stepTop}>

                                        <Icon
                                            size={32}
                                            aria-hidden="true"
                                        />

                                        <span
                                            className={styles.stepNumber}
                                            aria-hidden="true"
                                        >

                                            {step.number}

                                        </span>

                                    </div>


                                    <h3 className={styles.cardTitle}>

                                        {step.title}

                                    </h3>


                                    <p className={styles.cardDescription}>

                                        {step.description}

                                    </p>

                                </Motion.li>

                            );

                        })}

                    </ol>

                </div>

            </section>


            {/* =========================
                GAME MECHANICS
            ========================== */}

            <section

                className={`section ${styles.mechanicsSection}`}

                aria-labelledby="mechanics-title"

            >

                <div className={`container ${styles.inner}`}>

                    <div className={styles.heading}>

                        <span className={styles.eyebrow}>

                            Beyond the basics

                        </span>


                        <h2

                            id="mechanics-title"

                            className={styles.sectionTitle}

                        >

                            Built for Competition

                        </h2>


                        <span

                            className={styles.divider}

                            aria-hidden="true"

                        />

                    </div>


                    <div className={styles.mechanicsGrid}>

                        {gameMechanics.map((mechanic, index) => (

                            <Motion.article

                                key={mechanic.id}

                                className={styles.mechanicCard}

                                {...reveal(index * 0.08)}

                            >

                                <div className={styles.cardMedia}>

                                    <img

                                        src={mechanic.image}

                                        alt={mechanic.alt}

                                        loading="lazy"

                                        decoding="async"

                                    />


                                    {mechanic.isPlaceholder && (

                                        <span
                                            className={styles.previewLabel}
                                        >

                                            Preview

                                        </span>

                                    )}

                                </div>


                                <div className={styles.cardContent}>

                                    <span className={styles.eyebrow}>

                                        {mechanic.category}

                                    </span>


                                    <h3 className={styles.cardTitle}>

                                        {mechanic.title}

                                    </h3>


                                    <p className={styles.cardDescription}>

                                        {mechanic.description}

                                    </p>

                                </div>

                            </Motion.article>

                        ))}

                    </div>

                </div>

            </section>


            {/* =========================
                MEET THE CHAMPIONS
            ========================== */}

            <section

                className={`section ${styles.championsSection}`}

                aria-labelledby="meet-champions-title"

            >

                <div className="container">

                    <Motion.div

                        className={styles.championsPanel}

                        {...reveal()}

                    >

                        <div

                            className={styles.championsVisual}

                            aria-hidden="true"

                        >

                            <img

                                src="/assets/logos/TakeNextLogo.png"

                                alt=""

                                loading="lazy"

                            />

                        </div>


                        <span className={styles.eyebrow}>

                            Find your playstyle

                        </span>


                        <h2

                            id="meet-champions-title"

                            className={styles.sectionTitle}

                        >

                            Meet the Champions

                        </h2>


                        <span

                            className={styles.divider}

                            aria-hidden="true"

                        />


                        <p className={styles.championsDescription}>

                            Discover the characters behind
                            Take Next Target. Different
                            abilities and playstyles create
                            new opportunities for teamwork,
                            movement and competition.

                        </p>


                        <Button

                            to="/champions"

                            variant="primary"

                            size="lg"

                        >

                            EXPLORE CHAMPIONS

                            <ArrowRight size={22} />

                        </Button>

                    </Motion.div>

                </div>

            </section>


            {/* =========================
                POWER-UPS
            ========================== */}

            <PowerUpsSection />


            {/* =========================
                YOUR JOURNEY
            ========================== */}

            <section

                className={`section ${styles.journeySection}`}

                aria-labelledby="journey-title"

            >

                <div className={`container ${styles.inner}`}>

                    <div className={styles.centeredHeading}>

                        <span className={styles.eyebrow}>

                            What's next

                        </span>


                        <h2

                            id="journey-title"

                            className={styles.sectionTitle}

                        >

                            Your Journey Has Just Begun

                        </h2>


                        <span

                            className={styles.divider}

                            aria-hidden="true"

                        />

                    </div>


                    <div className={styles.journeyGrid}>

                        {journeyItems.map((item, index) => {

                            const Icon = item.icon;

                            const isAvailable =
                                Boolean(item.to || item.href);


                            return (

                                <Motion.article

                                    key={item.id}

                                    className={styles.journeyCard}

                                    {...reveal(index * 0.08)}

                                >

                                    <div

                                        className={styles.journeyIcon}

                                        aria-hidden="true"

                                    >

                                        <Icon size={34} />

                                    </div>


                                    <h3 className={styles.cardTitle}>

                                        {item.title}

                                    </h3>


                                    <p className={styles.cardDescription}>

                                        {item.description}

                                    </p>


                                    <div className={styles.journeyAction}>

                                        <Button

                                            variant={
                                                item.id === 'news'
                                                    ? 'primary'
                                                    : 'outline'
                                            }

                                            size="md"

                                            fullWidth

                                            to={item.to}

                                            href={
                                                item.href || undefined
                                            }

                                            disabled={!isAvailable}

                                            target={
                                                item.href
                                                    ? '_blank'
                                                    : undefined
                                            }

                                            rel={
                                                item.href
                                                    ? 'noopener noreferrer'
                                                    : undefined
                                            }

                                        >

                                            {item.actionLabel}

                                            {item.href

                                                ? <ArrowUpRight size={18} />

                                                : <ArrowRight size={18} />

                                            }

                                        </Button>


                                        {!isAvailable && (

                                            <span
                                                className={styles.unavailableNote}
                                            >

                                                {item.unavailableText}

                                            </span>

                                        )}

                                    </div>

                                </Motion.article>

                            );

                        })}

                    </div>

                </div>

            </section>

        </>

    );

}
