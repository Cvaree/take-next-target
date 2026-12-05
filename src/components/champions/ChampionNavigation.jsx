
import { useState } from 'react';
import { Link } from 'react-router';
import { UserRound } from 'lucide-react';

import styles from './ChampionNavigation.module.css';


function NavigationItem({
    champion,
    isActive,
    rosterSearch
}) {
    const thumbnail = champion.media?.thumbnail;
    const [failedImage, setFailedImage] = useState(null);

    const hasImage = thumbnail && thumbnail !== failedImage;

    return (
        <Link
            to={{
                pathname: `/champions/${champion.slug}`,
                search: rosterSearch
            }}
            className={`${styles.item} ${
                isActive ? styles.activeItem : ''
            }`}
            aria-current={isActive ? 'page' : undefined}
        >
            <div className={styles.thumbnail}>
                {hasImage ? (
                    <img
                        src={thumbnail}
                        alt=""
                        loading="lazy"
                        onError={() => setFailedImage(thumbnail)}
                    />
                ) : (
                    <UserRound
                        size={30}
                        strokeWidth={1.5}
                        aria-hidden="true"
                    />
                )}
            </div>

            <span className={styles.name}>
                {champion.name}
            </span>
        </Link>
    );
}


export default function ChampionNavigation({
    champions,
    activeSlug,
    rosterSearch = ''
}) {
    return (
        <nav
            className={styles.navigation}
            aria-label="Champion navigation"
        >
            <div className={styles.heading}>
                <span className={styles.eyebrow}>
                    Explore the roster
                </span>

                <h2 className={styles.title}>
                    Choose Another Champion
                </h2>
            </div>

            <ul className={styles.list} role="list">
                {champions.map(champion => (
                    <li key={champion.id}>
                        <NavigationItem
                            champion={champion}
                            isActive={champion.slug === activeSlug}
                            rosterSearch={rosterSearch}
                        />
                    </li>
                ))}
            </ul>
        </nav>
    );
}
