
import {
    Gamepad2,
    Palette,
    Music,
    ClipboardList,
    Monitor,
    Users,
    UserRound,
    HeartHandshake,
    ArrowRight
} from 'lucide-react';

import PageBanner from '../components/ui/PageBanner';
import Button from '../components/ui/Button';

import {
    creditGroups,
    creditMembers,
    websiteResponsibilities,
    specialThanks
} from '../data/credits';

import styles from './Credits.module.css';

import Reveal from '../components/animations/Reveal';

/* ==============================
   CONTRIBUTION ICONS
============================== */

const groupIcons = {
    development: Gamepad2,
    'art-design': Palette,
    audio: Music,
    production: ClipboardList,
    website: Monitor
};


/* ==============================
   GROUP CONTRIBUTORS
============================== */

const groupedCredits = creditGroups
    .map(group => ({
        ...group,

        members: creditMembers.filter(
            member => member.group === group.id
        )
    }))
    .filter(group => group.members.length > 0);


/* ==============================
   CREDIT MEMBER CARD
============================== */

function CreditMemberCard({ member }) {

    return (
        <article className={styles.memberCard}>

            <div className={styles.memberAvatar}>

                {member.image ? (

                    <img
                        src={member.image}
                        alt=""
                        loading="lazy"
                        decoding="async"
                    />

                ) : (

                    <UserRound
                        size={44}
                        strokeWidth={1.5}
                        aria-hidden="true"
                    />

                )}

            </div>

            <div className={styles.memberContent}>

                <h4 className={styles.memberName}>
                    {member.name}
                </h4>

                <span className={styles.memberRole}>
                    {member.role}
                </span>

                {member.contribution && (

                    <p className={styles.description}>
                        {member.contribution}
                    </p>

                )}

            </div>

        </article>
    );

}


/* ==============================
   CREDITS PAGE
============================== */

export default function Credits() {

    return (
        <>

            {/* PAGE BANNER */}

            <PageBanner
                title="Credits"
                eyebrow="The people behind the project"
                subtitle="Celebrating the people behind Take Next Target."
                backgroundImage="/assets/artwork/promotional/credits-banner.webp"
                size="md"
            />


            {/* BEHIND THE GAME */}

            <section
                className={`section ${styles.introSection}`}
                aria-labelledby="credits-intro-title"
            >

                <div className={`container ${styles.introGrid}`}>

                    <Reveal className={styles.introContent}>

                        <span className={styles.eyebrow}>
                            One shared vision
                        </span>

                        <h2
                            id="credits-intro-title"
                            className={styles.sectionTitle}
                        >
                            Behind the Game
                        </h2>

                        <span
                            className={styles.divider}
                            aria-hidden="true"
                        />

                        <p className={styles.introText}>
                            Every game begins with an idea.
                            Bringing that idea to life requires
                            creativity, technical expertise,
                            dedication and collaboration.
                        </p>

                        <p className={styles.description}>
                            Take Next Target brings together
                            different areas of development,
                            united by the goal of creating an
                            engaging multiplayer experience.
                        </p>

                        <p className={styles.description}>
                            This page recognizes the people
                            and contributions behind the game
                            and its promotional website.
                        </p>

                    </Reveal>

                    <div
                        className={styles.brandVisual}
                        aria-hidden="true"
                    >

                        <div className={styles.outerRing} />

                        <div className={styles.innerRing} />

                        <img
                            src="/assets/logos/TakeNextLogo.png"
                            alt=""
                            className={styles.brandLogo}
                        />

                    </div>

                </div>

            </section>


            {/* AREAS OF CONTRIBUTION */}

            <section
                className={`section ${styles.contributionSection}`}
                aria-labelledby="contribution-title"
            >

                <div className={`container ${styles.inner}`}>

                    <Reveal className={styles.heading}>

                        <span className={styles.eyebrow}>
                            Creativity meets technology
                        </span>

                        <h2
                            id="contribution-title"
                            className={styles.sectionTitle}
                        >
                            Areas of Contribution
                        </h2>

                        <span
                            className={styles.divider}
                            aria-hidden="true"
                        />

                        <p className={styles.description}>
                            Key disciplines involved in bringing
                            a multiplayer game to life.
                        </p>

                    </Reveal>

                    <Reveal
                        className={styles.contributionGrid}
                        distance={16}
                        delay={0.08}
                    >

                        {creditGroups
                            .filter(group => group.id !== 'website')
                            .map(group => {

                                const Icon =
                                    groupIcons[group.id] ?? Users;

                                return (
                                    <article
                                        key={group.id}
                                        className={styles.contributionCard}
                                    >

                                        <div
                                            className={styles.iconBox}
                                            aria-hidden="true"
                                        >
                                            <Icon size={28} />
                                        </div>

                                        <h3 className={styles.cardTitle}>
                                            {group.title}
                                        </h3>

                                        <p className={styles.description}>
                                            {group.description}
                                        </p>

                                    </article>
                                );

                            })}

                    </Reveal>

                </div>

            </section>


            {/* MEET THE TEAM */}

            <section
                className={`section ${styles.teamSection}`}
                aria-labelledby="credits-team-title"
            >

                <div className={`container ${styles.inner}`}>

                    <Reveal className={styles.heading}>

                        <span className={styles.eyebrow}>
                            The contributors
                        </span>

                        <h2
                            id="credits-team-title"
                            className={styles.sectionTitle}
                        >
                            Meet the Team
                        </h2>

                        <span
                            className={styles.divider}
                            aria-hidden="true"
                        />

                    </Reveal>

                    {groupedCredits.length > 0 ? (

                        <div className={styles.teamGroups}>

                            {groupedCredits.map(group => {

                                const Icon =
                                    groupIcons[group.id] ?? Users;

                                return (
                                    <section
                                        key={group.id}
                                        className={styles.teamGroup}
                                        aria-labelledby={`credits-${group.id}`}
                                    >

                                        <Reveal className={styles.groupHeading}>

                                            <Icon
                                                size={26}
                                                aria-hidden="true"
                                            />

                                            <h3 id={`credits-${group.id}`}>
                                                {group.title}
                                            </h3>

                                        </Reveal>

                                        <div className={styles.membersGrid}>

                                            {group.members.map(member => (

                                                <CreditMemberCard
                                                    key={member.id}
                                                    member={member}
                                                />

                                            ))}

                                        </div>

                                    </section>
                                );

                            })}

                        </div>

                    ) : (

                        <Reveal
                            className={styles.emptyState}
                            distance={16}
                        >

                            <Users
                                size={52}
                                strokeWidth={1.5}
                                aria-hidden="true"
                            />

                            <h3 className={styles.cardTitle}>
                                Team Credits Coming Soon
                            </h3>

                            <p className={styles.description}>
                                Confirmed contributor profiles and
                                individual credits will appear here
                                when available.
                            </p>

                        </Reveal>

                    )}

                </div>

            </section>


            {/* WEBSITE DEVELOPMENT */}

            <section
                className={`section ${styles.websiteSection}`}
                aria-labelledby="website-credits-title"
            >

                <div className="container">

                    <Reveal
                        className={styles.websitePanel}
                        distance={16}
                    >

                        <div
                            className={styles.websiteVisual}
                            aria-hidden="true"
                        >

                            <div className={styles.browserFrame}>

                                <div className={styles.browserBar}>
                                    <span />
                                    <span />
                                    <span />
                                </div>

                                <div className={styles.browserContent}>
                                    <Monitor
                                        size={72}
                                        strokeWidth={1.3}
                                    />
                                </div>

                            </div>

                        </div>

                        <div className={styles.websiteContent}>

                            <span className={styles.eyebrow}>
                                Digital experience
                            </span>

                            <h2
                                id="website-credits-title"
                                className={styles.sectionTitle}
                            >
                                Website Development
                            </h2>

                            <span
                                className={styles.divider}
                                aria-hidden="true"
                            />

                            <p className={styles.introText}>
                                Bringing the Take Next Target
                                experience beyond the game itself.
                            </p>

                            <p className={styles.description}>
                                The promotional website is designed
                                and developed to present the game,
                                its mechanics, development updates
                                and community through a consistent
                                and responsive digital experience.
                            </p>

                            <ul className={styles.responsibilities}>

                                {websiteResponsibilities.map(item => (

                                    <li key={item}>
                                        {item}
                                    </li>

                                ))}

                            </ul>

                        </div>

                    </Reveal>

                </div>

            </section>


            {/* SPECIAL THANKS */}

            <section
                className={`section ${styles.thanksSection}`}
                aria-labelledby="special-thanks-title"
            >

                <Reveal className={`container ${styles.thanksContent}`}>

                    <HeartHandshake
                        size={52}
                        strokeWidth={1.4}
                        aria-hidden="true"
                        className={styles.thanksIcon}
                    />

                    <span className={styles.eyebrow}>
                        Every contribution matters
                    </span>

                    <h2
                        id="special-thanks-title"
                        className={styles.sectionTitle}
                    >
                        Special Thanks
                    </h2>

                    <span
                        className={styles.divider}
                        aria-hidden="true"
                    />

                    <p className={styles.description}>
                        Thank you to everyone supporting the
                        project, sharing ideas and helping
                        Take Next Target move forward.
                    </p>

                    {specialThanks.length > 0 && (

                        <ul className={styles.thanksList}>

                            {specialThanks.map(item => (

                                <li key={item.id}>
                                    {item.name}
                                </li>

                            ))}

                        </ul>

                    )}

                </Reveal>

            </section>


            {/* EXPLORE THE PROJECT */}

            <section
                className={`section ${styles.exploreSection}`}
                aria-labelledby="credits-explore-title"
            >

                <div className="container">

                    <Reveal
                        className={styles.explorePanel}
                        distance={16}
                    >

                        <span className={styles.eyebrow}>
                            Discover more
                        </span>

                        <h2
                            id="credits-explore-title"
                            className={styles.sectionTitle}
                        >
                            Explore the Project
                        </h2>

                        <p className={styles.description}>
                            Learn more about Take Next Target
                            and follow its development journey.
                        </p>

                        <div className={styles.exploreActions}>

                            <Button
                                to="/about-game"
                                variant="primary"
                                size="lg"
                            >
                                ABOUT THE GAME
                                <ArrowRight size={20} />
                            </Button>

                            <Button
                                to="/news"
                                variant="outline"
                                size="lg"
                            >
                                LATEST NEWS
                                <ArrowRight size={20} />
                            </Button>

                        </div>

                    </Reveal>

                </div>

            </section>

        </>
    );

}
