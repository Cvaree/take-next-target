
import { useSearchParams } from 'react-router';

import {
    Newspaper,
    FileClock,
    ArrowRight
} from 'lucide-react';

import {
    AnimatePresence,
    motion as Motion,
    useReducedMotion
} from 'motion/react';

import PageBanner from '../components/ui/PageBanner';
import Button from '../components/ui/Button';
import NewsCard from '../components/news/NewsCard';

import { news, getNewsImageLabel } from '../data/news';
import { patchNotes } from '../data/patchNotes';

import styles from './News.module.css';

import Reveal from '../components/animations/Reveal';

const tabs = [

    {
        id: 'news',
        label: 'News',
        icon: Newspaper
    },

    {
        id: 'patch-notes',
        label: 'Patch Notes',
        icon: FileClock
    }

];


const featuredArticle = news.find(
    article => article.slug === 'behind-the-development'
) ?? news[0];


export default function News() {


    const [searchParams, setSearchParams] = useSearchParams();

    const shouldReduceMotion = useReducedMotion();

    // Read active tab from URL

    const requestedTab = searchParams.get('tab');

    const activeTab = requestedTab === 'patch-notes'
        ? 'patch-notes'
        : 'news';


    // Select articles based on active tab

    const articles = activeTab === 'news'
        ? news
        : patchNotes;


    // Generate unique categories

    const categories = [

        'All',

        ...new Set(
            articles
                .map(article => article.category)
                .filter(category => category && category !== 'All')
        )

    ];


    // Read active category from URL

    const requestedCategory = searchParams.get('category');

    const activeCategory = categories.includes(requestedCategory)
        ? requestedCategory
        : 'All';


    // Filter articles

    const filteredArticles = activeCategory === 'All'

        ? articles

        : articles.filter(
            article => article.category === activeCategory
        );


    // Preserve archive URL parameters

    const archiveQuery = searchParams.toString();

    const archiveSearch = archiveQuery
        ? `?${archiveQuery}`
        : '';


    // Update URL filters

    function updateFilters(tab, category) {

        const nextParams = new URLSearchParams(searchParams);

        nextParams.delete('tab');
        nextParams.delete('category');


        if (tab === 'patch-notes') {

            nextParams.set('tab', tab);

        }


        if (category !== 'All') {

            nextParams.set('category', category);

        }


        setSearchParams(nextParams, {

            replace: true

        });

    }


    // Handle tab change

    function handleTabChange(tab) {

        if (tab === activeTab) {
            return;
        }

        updateFilters(tab, 'All');

    }


    // Handle category change

    function handleCategoryChange(category) {

        if (category === activeCategory) {
            return;
        }

        updateFilters(activeTab, category);

    }


    const contentTransition = {

        initial: shouldReduceMotion
            ? false
            : { opacity: 0 },

        animate: {
            opacity: 1
        },

        transition: {
            duration: shouldReduceMotion ? 0 : 0.25,
            ease: [0.16, 1, 0.3, 1]
        }

    };

    return (

        <>

            {/* Page banner */}

            <PageBanner

                title="Latest News"

                subtitle="Discover the latest development updates."

                backgroundImage="/assets/artwork/promotional/news-banner.webp"

                size="md"

            />


            {/* Main news content */}

            <section className={`section ${styles.newsSection}`}>

                <div className={`container ${styles.inner}`}>

                    {/* Featured article */}

                    {featuredArticle && (

                        <section

                            className={styles.featuredSection}

                            aria-labelledby="featured-news-title"

                        >

                            <Reveal className={styles.heading}>

                                <span className={styles.eyebrow}>
                                    In the spotlight
                                </span>

                                <h2

                                    id="featured-news-title"

                                    className={styles.sectionTitle}

                                >

                                    Featured News

                                </h2>

                                <span
                                    className={styles.divider}
                                    aria-hidden="true"
                                />

                            </Reveal>

                            <Reveal distance={16} delay={0.08}>
                                <article className={styles.featuredArticle}>

                                    <div className={styles.featuredMedia}>

                                        <img

                                            src={featuredArticle.image}

                                            alt=""

                                            loading="lazy"

                                            decoding="async"

                                            className={styles.featuredImage}

                                        />


                                        {getNewsImageLabel(featuredArticle) && (
                                            <span className={styles.previewLabel}>
                                                {getNewsImageLabel(featuredArticle)}
                                            </span>
                                        )}

                                    </div>


                                    <div className={styles.featuredContent}>

                                        <span className={styles.articleCategory}>

                                            {featuredArticle.category}

                                        </span>


                                        <h3 className={styles.featuredTitle}>

                                            {featuredArticle.title}

                                        </h3>


                                        <span
                                            className={styles.divider}
                                            aria-hidden="true"
                                        />


                                        <p className={styles.featuredDescription}>

                                            {featuredArticle.description}

                                        </p>


                                        <Button

                                            to={`/news/${featuredArticle.slug}${archiveSearch}`}

                                            variant="primary"

                                            size="md"

                                        >

                                            READ ARTICLE

                                            <ArrowRight size={20} />

                                        </Button>


                                    </div>

                                </article>
                            </Reveal>

                        </section>

                    )}


                    {/* News archive */}

                    <section

                        className={styles.archive}

                        aria-labelledby="news-archive-title"

                    >

                        <Reveal className={styles.heading}>

                            <span className={styles.eyebrow}>

                                Stay informed

                            </span>


                            <h2

                                id="news-archive-title"

                                className={styles.sectionTitle}

                            >

                                Explore Updates

                            </h2>


                            <span
                                className={styles.divider}
                                aria-hidden="true"
                            />

                        </Reveal>


                        {/* Main navigation */}

                        <div

                            className={styles.tabs}

                            role="group"

                            aria-label="Update type"

                        >

                            {tabs.map(tab => {

                                const Icon = tab.icon;

                                return (

                                    <button

                                        key={tab.id}

                                        type="button"

                                        className={[

                                            styles.tab,

                                            activeTab === tab.id
                                                ? styles.activeTab
                                                : ''

                                        ].filter(Boolean).join(' ')}

                                        onClick={() => {
                                            handleTabChange(tab.id);
                                        }}

                                        aria-pressed={
                                            activeTab === tab.id
                                        }

                                    >

                                        <Icon size={20} aria-hidden="true" />

                                        {tab.label}

                                    </button>

                                );

                            })}

                        </div>


                        {/* Category filters */}

                        {categories.length > 1 && (

                            <div

                                className={styles.filters}

                                role="group"

                                aria-label="Filter articles by category"

                            >

                                {categories.map(category => (

                                    <button

                                        key={category}

                                        type="button"

                                        className={[

                                            styles.filterButton,

                                            activeCategory === category
                                                ? styles.activeFilter
                                                : ''

                                        ].filter(Boolean).join(' ')}

                                        onClick={() => {
                                            handleCategoryChange(category);
                                        }}

                                        aria-pressed={
                                            activeCategory === category
                                        }

                                    >

                                        {category === 'All'
                                            ? 'All Updates'
                                            : category}

                                    </button>

                                ))}

                            </div>

                        )}


                        {/* Results count */}

                        <p

                            className={styles.resultsCount}

                            aria-live="polite"

                        >

                            {filteredArticles.length}

                            {' '}

                            {filteredArticles.length === 1
                                ? 'article'
                                : 'articles'}

                        </p>


                        {/* Article grid */}

                        <Reveal distance={16} delay={0.08}>

                            <AnimatePresence initial={false}>

                                {filteredArticles.length > 0 ? (

                                    <Motion.div

                                        key={`articles-${activeTab}-${activeCategory}`}

                                        className={styles.newsGrid}

                                        {...contentTransition}

                                    >

                                        {filteredArticles.map(article => (

                                            <NewsCard

                                                key={article.id}

                                                article={article}

                                                archiveSearch={archiveSearch}

                                            />

                                        ))}

                                    </Motion.div>

                                ) : (

                                    <Motion.div

                                        key={`empty-${activeTab}-${activeCategory}`}

                                        className={styles.emptyState}

                                        {...contentTransition}

                                    >

                                            {activeTab === 'patch-notes'

                                                ? <FileClock
                                                    size={48}
                                                    aria-hidden="true"
                                                />

                                                : <Newspaper
                                                    size={48}
                                                    aria-hidden="true"
                                                />

                                            }


                                            <h3 className={styles.emptyTitle}>

                                                {activeTab === 'patch-notes'

                                                    ? 'No Patch Notes Yet'

                                                    : 'No News Available'}

                                            </h3>


                                            <p className={styles.emptyDescription}>

                                                {activeTab === 'patch-notes'

                                                    ? 'Official patch notes will appear here once they are published.'

                                                    : 'Development updates will appear here when they become available.'}

                                            </p>


                                            {activeTab === 'patch-notes' && (

                                                <Button

                                                    variant="outline"

                                                    size="md"

                                                    onClick={() => {
                                                        handleTabChange('news');
                                                    }}

                                                >

                                                    EXPLORE NEWS

                                                </Button>

                                            )}


                                    </Motion.div>

                                )}

                            </AnimatePresence>

                        </Reveal>

                    </section>

                </div>

            </section>

        </>

    );

}

