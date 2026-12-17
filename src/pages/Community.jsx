
import {

    MessagesSquare,
    Newspaper,
    MessageSquare,
    ArrowRight,
    ArrowUpRight,
    Plus

} from 'lucide-react';

import PageBanner from '../components/ui/PageBanner';
import Button from '../components/ui/Button';

import { contactConfig } from '../data/contact';

import {

    communityChannels,
    communityEvents,
    communityCreations,
    communityFaq

} from '../data/community';

import styles from './Community.module.css';

import Reveal from '../components/animations/Reveal';


/* ==============================
   COMMUNITY ICONS
============================== */

const channelIcons = {

    news: Newspaper,

    feedback: MessageSquare

};


/* ==============================
   COMMUNITY ACTIVITY
============================== */

const activitySections = [

    {
        id: 'community-events',

        eyebrow: 'Get involved',

        title: 'Community Events',

        items: communityEvents,

        emptyImage:
            '/assets/artwork/promotional/community-events.webp',

        emptyTitle: 'No Upcoming Events',

        emptyDescription:
            'Official community events and activities will appear here when announced.'
    },

    {
        id: 'community-spotlight',

        eyebrow: 'Created by the community',

        title: 'Community Spotlight',

        items: communityCreations,

        emptyImage:
            '/assets/artwork/promotional/community-spotlight.webp',

        emptyTitle: 'No Published Creations',

        emptyDescription:
            'This space is reserved for future fan art, gameplay highlights and community creations.'
    }

];


/* ==============================
   COMMUNITY PAGE
============================== */

export default function Community() {

    const discordUrl = contactConfig.discordUrl;


    const faqItems = [

        {
            id: 'join-community',

            question: 'How can I join the community?',

            answer: discordUrl

                ? 'Use the Join Discord button above to access the official community invitation.'

                : 'The official Discord invitation is not available yet. Follow development announcements for future information.'
        },

        ...communityFaq

    ];


    return (

        <>

            {/* =========================
                PAGE BANNER
            ========================== */}

            <PageBanner

                title="Community"

                eyebrow="Connect. Share. Play."

                subtitle="Be part of the Take Next Target journey."

                backgroundImage="/assets/artwork/promotional/community-banner.webp"

                size="community"

            />


            {/* =========================
                COMMUNITY HUB
            ========================== */}

            <section

                className={`section ${styles.hubSection}`}

                aria-labelledby="community-hub-title"

            >

                <div className={`container ${styles.inner}`}>

                    {/* Section introduction */}

                    <Reveal className={styles.heading}>

                        <span className={styles.eyebrow}>

                            Better together

                        </span>


                        <h2

                            id="community-hub-title"

                            className={styles.sectionTitle}

                        >

                            More Than Just a Game

                        </h2>


                        <span

                            className={styles.divider}

                            aria-hidden="true"

                        />


                        <p className={styles.intro}>

                            Take Next Target is more than
                            competition. It is an opportunity
                            to connect with other players,
                            share experiences and follow the
                            journey of an evolving multiplayer
                            game.

                        </p>

                    </Reveal>


                    {/* Discord community hub */}

                    <Reveal
                        className={styles.discordPanel}
                        distance={16}
                        delay={0.08}
                    >

                        <div

                            className={styles.discordVisual}

                            aria-hidden="true"

                        >

                            <MessagesSquare

                                strokeWidth={1.4}

                            />

                        </div>


                        <div className={styles.discordContent}>

                            <span className={styles.discordEyebrow}>

                                Community Hub

                            </span>


                            <h3 className={styles.discordTitle}>

                                Join the Conversation

                            </h3>


                            <p className={styles.description}>

                                Connect with other players,
                                discuss the game, share your
                                ideas and follow future
                                development announcements.

                            </p>


                            <div className={styles.discordAction}>

                                <Button

                                    variant="primary"

                                    size="lg"

                                    href={discordUrl || undefined}

                                    disabled={!discordUrl}

                                    target="_blank"

                                    rel="noopener noreferrer"

                                >

                                    JOIN DISCORD

                                    <ArrowUpRight size={20} />

                                </Button>


                                {!discordUrl && (

                                    <span className={styles.note}>

                                        Official invite link
                                        unavailable

                                    </span>

                                )}

                            </div>

                        </div>

                    </Reveal>


                    {/* Additional community channels */}

                    <Reveal className={styles.channelsGrid}>

                        {communityChannels.map(channel => {

                            const Icon =
                                channelIcons[channel.id]
                                ?? MessageSquare;


                            return (

                                <article

                                    key={channel.id}

                                    className={styles.channelCard}

                                >

                                    <div

                                        className={styles.channelIcon}

                                        aria-hidden="true"

                                    >

                                        <Icon size={30} />

                                    </div>


                                    <span className={styles.eyebrow}>

                                        {channel.category}

                                    </span>


                                    <h3 className={styles.cardTitle}>

                                        {channel.title}

                                    </h3>


                                    <p className={styles.description}>

                                        {channel.description}

                                    </p>


                                    <div className={styles.channelAction}>

                                        <Button

                                            to={channel.to}

                                            variant="outline"

                                            size="md"

                                        >

                                            {channel.actionLabel}

                                            <ArrowRight size={18} />

                                        </Button>


                                        {channel.note && (

                                            <p className={styles.note}>

                                                {channel.note}

                                            </p>

                                        )}

                                    </div>

                                </article>

                            );

                        })}

                    </Reveal>

                </div>

            </section>


            {/* =========================
                COMMUNITY ACTIVITIES
            ========================== */}

            <section

                className={`section ${styles.activitySection}`}

                aria-label="Community activities"

            >

                <div className={`container ${styles.activityGrid}`}>

                    {activitySections.map(activity => {

                        return (

                            <section

                                key={activity.id}

                                className={styles.activityBlock}

                                aria-labelledby={`${activity.id}-title`}

                            >

                                <Reveal  className={styles.heading}>

                                    <span className={styles.eyebrow}>

                                        {activity.eyebrow}

                                    </span>


                                    <h2

                                        id={`${activity.id}-title`}

                                        className={styles.sectionTitle}

                                    >

                                        {activity.title}

                                    </h2>


                                    <span

                                        className={styles.divider}

                                        aria-hidden="true"

                                    />

                                </Reveal>


                                {activity.items.length > 0 ? (

                                    <Reveal
                                        className={styles.activityList}
                                        distance={16}
                                        delay={0.08}
                                    >

                                        {activity.items.map(item => (

                                            <article

                                                key={item.id}

                                                className={styles.activityCard}

                                            >

                                                {item.image && (

                                                    <div className={styles.activityMedia}>

                                                        <img
                                                            src={item.image}
                                                            alt={item.alt ?? ''}
                                                            loading="lazy"
                                                            decoding="async"
                                                            className={styles.activityImage}
                                                        />

                                                        {item.imageType === 'concept' && (
                                                            <span className={styles.previewLabel}>
                                                                Concept Artwork
                                                            </span>
                                                        )}

                                                    </div>

                                                )}


                                                <div className={styles.activityContent}>

                                                    {item.meta && (

                                                        <span className={styles.eyebrow}>

                                                            {item.meta}

                                                        </span>

                                                    )}


                                                    <h3 className={styles.cardTitle}>

                                                        {item.title}

                                                    </h3>


                                                    <p className={styles.description}>

                                                        {item.description}

                                                    </p>

                                                </div>

                                            </article>

                                        ))}

                                    </Reveal>

                                ) : (

                                <Reveal
                                    className={styles.emptyState}
                                    distance={16}
                                    delay={0.08}
                                >

                                    <div className={styles.activityMedia}>

                                        <img
                                            src={activity.emptyImage}
                                            alt=""
                                            loading="lazy"
                                            decoding="async"
                                            className={styles.activityImage}
                                        />

                                        <span className={styles.previewLabel}>
                                            Concept Artwork
                                        </span>

                                    </div>

                                    <div className={styles.emptyContent}>

                                        <h3 className={styles.emptyTitle}>
                                            {activity.emptyTitle}
                                        </h3>

                                        <p className={styles.description}>
                                            {activity.emptyDescription}
                                        </p>

                                    </div>

                                </Reveal>

                                )}

                            </section>

                        );

                    })}

                </div>

            </section>


            {/* =========================
                COMMUNITY FAQ
            ========================== */}

            <section

                className={`section ${styles.faqSection}`}

                aria-labelledby="community-faq-title"

            >

                <div className={`container ${styles.inner}`}>

                    <Reveal className={styles.centeredHeading}>

                        <span className={styles.eyebrow}>

                            Good to know

                        </span>


                        <h2

                            id="community-faq-title"

                            className={styles.sectionTitle}

                        >

                            Community FAQ

                        </h2>


                        <span

                            className={styles.divider}

                            aria-hidden="true"

                        />


                        <p className={styles.intro}>

                            Find answers to common questions
                            about the Take Next Target community.

                        </p>

                    </Reveal>


                    <div className={styles.faqList}>

                        {faqItems.map(item => (

                            <details

                                key={item.id}

                                name="community-faq"

                                className={styles.faqItem}

                            >

                                <summary

                                    className={styles.faqQuestion}

                                >

                                    <span>

                                        {item.question}

                                    </span>


                                    <Plus

                                        size={22}

                                        aria-hidden="true"

                                        className={styles.faqIcon}

                                    />

                                </summary>


                                <div className={styles.faqAnswer}>

                                    <p>

                                        {item.answer}

                                    </p>

                                </div>

                            </details>

                        ))}

                    </div>

                </div>

            </section>

        </>

    );

}
