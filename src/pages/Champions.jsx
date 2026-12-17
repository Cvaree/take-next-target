
import { useSearchParams } from 'react-router';

import {
    motion as Motion,
    useReducedMotion
} from 'motion/react';

import { SearchX, Users } from 'lucide-react';

import PageBanner from '../components/ui/PageBanner';
import Button from '../components/ui/Button';

import ChampionCard from '../components/champions/ChampionCard';
import ChampionFilters from '../components/champions/ChampionFilters';

import { champions } from '../data/champions';

import Reveal from '../components/animations/Reveal';

import styles from './Champions.module.css';


/* ==============================
   CHAMPION ROLES
============================== */

const championRoles = [
    ...new Set(
        champions
            .map(champion => champion.role?.trim())
            .filter(Boolean)
    )
];


/* ==============================
   ROSTER POSITIONS
============================== */

const roster = champions.map((champion, index) => ({
    champion,
    position: index + 1
}));


/* ==============================
   CHAMPIONS PAGE
============================== */

export default function Champions() {

    const [searchParams, setSearchParams] = useSearchParams();

    const rosterSearch = searchParams.toString();

    const shouldReduceMotion = useReducedMotion();


    /* READ URL PARAMETERS */

    const search = searchParams.get('q') ?? '';

    const requestedRole = searchParams.get('role') ?? '';

    const activeRole = championRoles.includes(requestedRole)
        ? requestedRole
        : '';

    const normalizedSearch = search.trim().toLowerCase();

    const hasFilters = Boolean(search || requestedRole);


    /* FILTER CHAMPIONS */

    const filteredChampions = roster.filter(({ champion }) => {

        const matchesSearch = champion.name
            .toLowerCase()
            .includes(normalizedSearch);

        const matchesRole =
            activeRole === '' ||
            champion.role?.trim() === activeRole;

        return matchesSearch && matchesRole;

    });


    /* UPDATE URL PARAMETERS */

    function updateFilter(key, value) {

        const nextParams = new URLSearchParams(searchParams);

        if (value) {

            nextParams.set(key, value);

        } else {

            nextParams.delete(key);

        }

        setSearchParams(nextParams, {
            replace: true
        });

    }


    /* RESET ALL CHAMPION FILTERS */

    function resetFilters() {

        const nextParams = new URLSearchParams(searchParams);

        nextParams.delete('q');
        nextParams.delete('role');

        setSearchParams(nextParams, {
            replace: true
        });

    }


    return (
        <>

            {/* PAGE BANNER */}

            <PageBanner
                title="Choose Your Champion"
                eyebrow="Find your playstyle"
                subtitle="Discover the characters behind Take Next Target."
                backgroundImage="/assets/artwork/champions/champions-banner.webp"
                size="champions"
            />


            {/* CHAMPIONS ROSTER */}

            <section
                className={`section ${styles.rosterSection}`}
                aria-labelledby="champions-roster-title"
            >

                <div className={`container ${styles.inner}`}>

                    {/* SECTION HEADING */}

                    <Reveal className={styles.heading}>

                        <span className={styles.eyebrow}>
                            Explore the roster
                        </span>

                        <h2
                            id="champions-roster-title"
                            className={styles.sectionTitle}
                        >
                            Meet the Champions
                        </h2>

                        <span
                            className={styles.divider}
                            aria-hidden="true"
                        />

                        <p className={styles.intro}>
                            Explore early character concepts,
                            discover their unique abilities
                            and follow their evolution throughout
                            the development of Take Next Target.
                        </p>

                    </Reveal>


                    {/* FILTERS */}

                    <ChampionFilters
                        search={search}
                        activeRole={activeRole}
                        roles={championRoles}
                        onSearchChange={value =>
                            updateFilter('q', value)
                        }
                        onRoleChange={value =>
                            updateFilter('role', value)
                        }
                        onReset={resetFilters}
                        hasFilters={hasFilters}
                    />


                    {/* RESULT COUNT */}

                    <div className={styles.resultsHeader}>

                        <p
                            className={styles.resultCount}
                            role="status"
                        >

                            Showing{' '}

                            <strong>
                                {filteredChampions.length}
                            </strong>

                            {' '}of{' '}

                            <strong>
                                {champions.length}
                            </strong>

                            {' '}

                            {champions.length === 1
                                ? 'champion'
                                : 'champions'}

                        </p>

                    </div>


                    {/* CHAMPION CARDS */}

                    {filteredChampions.length > 0 ? (

                        <ul
                            className={styles.rosterGrid}
                            aria-label="Champions roster"
                            role="list"
                        >

                            {filteredChampions.map(
                                ({ champion, position }, index) => (

                                    <Motion.li
                                        key={champion.id}
                                        className={styles.rosterItem}
                                        initial={
                                            shouldReduceMotion
                                                ? false
                                                : { opacity: 0, y: 16 }
                                        }
                                        animate={{
                                            opacity: 1,
                                            y: 0
                                        }}
                                        transition={{
                                            duration: shouldReduceMotion
                                                ? 0
                                                : 0.35,

                                            delay: shouldReduceMotion
                                                ? 0
                                                : Math.min(index * 0.06, 0.18),

                                            ease: [0.16, 1, 0.3, 1]
                                        }}
                                    >

                                        <ChampionCard
                                            champion={champion}
                                            position={position}
                                            rosterSearch={rosterSearch ? `?${rosterSearch}` : ''}
                                        />

                                    </Motion.li>

                                )
                            )}

                        </ul>

                    ) : (

                        <div className={styles.emptyState}>

                            {champions.length > 0 ? (

                                <SearchX
                                    size={52}
                                    strokeWidth={1.5}
                                    aria-hidden="true"
                                />

                            ) : (

                                <Users
                                    size={52}
                                    strokeWidth={1.5}
                                    aria-hidden="true"
                                />

                            )}

                            <h3 className={styles.emptyTitle}>

                                {champions.length > 0
                                    ? 'No Champions Found'
                                    : 'Champions Coming Soon'}

                            </h3>

                            <p className={styles.emptyDescription}>

                                {champions.length > 0
                                    ? 'No characters match your current search or filters. Try a different search.'
                                    : 'Character information will appear here when available.'}

                            </p>

                            {hasFilters && (

                                <Button
                                    type="button"
                                    variant="outline"
                                    size="md"
                                    onClick={resetFilters}
                                >
                                    RESET FILTERS
                                </Button>

                            )}

                        </div>

                    )}


                    {/* DEVELOPMENT DISCLAIMER */}

                    <div className={styles.developmentNote}>

                        <span
                            className={styles.noteDot}
                            aria-hidden="true"
                        />

                        <p>
                            Character information and abilities
                            are based on early development
                            material and are subject to change.
                        </p>

                    </div>

                </div>

            </section>

        </>
    );

}
