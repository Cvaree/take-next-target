
import { Search, X, RotateCcw } from 'lucide-react';

import styles from './ChampionFilters.module.css';


export default function ChampionFilters({
    search,
    activeRole,
    roles,
    onSearchChange,
    onRoleChange,
    onReset,
    hasFilters
}) {

    return (
        <div className={styles.filters}>

            <div className={styles.toolbar}>

                {/* ROLE FILTERS */}

                {roles.length > 0 && (

                    <div
                        className={styles.roleFilters}
                        role="group"
                        aria-label="Filter champions by role"
                    >

                        <button
                            type="button"
                            className={`${styles.filterButton} ${
                                activeRole === ''
                                    ? styles.activeFilter
                                    : ''
                            }`}
                            aria-pressed={activeRole === ''}
                            onClick={() => onRoleChange('')}
                        >
                            All Champions
                        </button>

                        {roles.map(role => (

                            <button
                                key={role}
                                type="button"
                                className={`${styles.filterButton} ${
                                    activeRole === role
                                        ? styles.activeFilter
                                        : ''
                                }`}
                                aria-pressed={activeRole === role}
                                onClick={() => onRoleChange(role)}
                            >
                                {role}
                            </button>

                        ))}

                    </div>

                )}


                {/* SEARCH FIELD */}

                <div className={styles.searchBox}>

                    <Search
                        size={20}
                        className={styles.searchIcon}
                        aria-hidden="true"
                    />

                    <input
                        type="text"
                        aria-label="Search champions"
                        placeholder="Search champions..."
                        value={search}
                        onChange={event =>
                            onSearchChange(event.target.value)
                        }
                        className={styles.searchInput}
                    />

                    {search && (

                        <button
                            type="button"
                            className={styles.clearButton}
                            aria-label="Clear champion search"
                            onClick={() => onSearchChange('')}
                        >
                            <X size={18} aria-hidden="true" />
                        </button>

                    )}

                </div>

            </div>


            {/* RESET FILTERS */}

            {hasFilters && (

                <button
                    type="button"
                    className={styles.resetButton}
                    onClick={onReset}
                >

                    <RotateCcw size={16} aria-hidden="true" />

                    Reset Filters

                </button>

            )}

        </div>
    );

}
