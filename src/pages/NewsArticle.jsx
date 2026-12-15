
import { useEffect } from 'react';

import { useParams, useLocation } from 'react-router';

import {
    ArrowLeft,
    ArrowRight,
    FileQuestion
} from 'lucide-react';

import Button from '../components/ui/Button';
import NewsCard from '../components/news/NewsCard';

import { news, getNewsImageLabel } from '../data/news';
import { patchNotes } from '../data/patchNotes';

import styles from './NewsArticle.module.css';

import Reveal from '../components/animations/Reveal';

const allArticles = [
    ...news,
    ...patchNotes
];


function formatDate(date) {

    if (!date) {
        return null;
    }

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
        return null;
    }

    return new Intl.DateTimeFormat('en-US', {

        month: 'long',
        day: 'numeric',
        year: 'numeric',
        timeZone: 'UTC'

    }).format(parsedDate);

}


export default function NewsArticle() {

    const { slug } = useParams();


    const { search } = useLocation();


    // Preserve the original news archive context

    const archiveSearch = search || (

        patchNotes.some(item => item.slug === slug)

            ? '?tab=patch-notes'

            : ''

    );


    const backToNewsUrl = `/news${archiveSearch}`;


    // Find the requested article

    const article = allArticles.find(
        item => item.slug === slug
    );


    // Reset scroll position when changing articles

    useEffect(() => {

        window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'instant'
        });

    }, [slug]);


    // Article not found

    if (!article) {

        return (

            <section
                className={`section ${styles.articleSection}`}
            >

                <div className="container">

                    <div className={styles.notFound}>

                        <FileQuestion
                            size={64}
                            aria-hidden="true"
                        />

                        <span className={styles.eyebrow}>
                            News archive
                        </span>

                        <h1 className={styles.title}>
                            Article Not Found
                        </h1>

                        <p className={styles.intro}>
                            The article you are looking for
                            does not exist or is no longer
                            available.
                        </p>

                        <Button
                            to={backToNewsUrl}
                            variant="primary"
                            size="md"
                        >

                            <ArrowLeft size={20} />

                            BACK TO NEWS

                        </Button>

                    </div>

                </div>

            </section>

        );

    }


    const {

        title,
        category,
        image,
        description,
        date,
        isPlaceholder,
        content = []

    } = article;


    const formattedDate = formatDate(date);
    const imageLabel = getNewsImageLabel(article);

    // Related articles

    const otherArticles = allArticles.filter(
        item => item.slug !== slug
    );


    const sameCategoryArticles = otherArticles.filter(
        item => item.category === category
    );


    const differentCategoryArticles = otherArticles.filter(
        item => item.category !== category
    );


    const relatedArticles = [

        ...sameCategoryArticles,
        ...differentCategoryArticles

    ].slice(0, 3);


    return (

        <section
            className={`section ${styles.articleSection}`}
        >

            <div className={`container ${styles.inner}`}>

                {/* Back navigation */}

                <div className={styles.navigation}>

                    <Button
                        to={backToNewsUrl}
                        variant="outline"
                        size="sm"
                    >

                        <ArrowLeft size={18} />

                        BACK TO NEWS

                    </Button>

                </div>


                {/* Main article */}

                <article className={styles.article}>

                    <header className={styles.articleHeader}>

                        <div className={styles.metadata}>

                            <span className={styles.category}>
                                {category}
                            </span>


                            {formattedDate && (

                                <time
                                    dateTime={date}
                                    className={styles.date}
                                >
                                    {formattedDate}
                                </time>

                            )}


                            {isPlaceholder && (

                                <span className={styles.previewStatus}>
                                    Development Preview
                                </span>

                            )}

                        </div>


                        <h1 className={styles.title}>
                            {title}
                        </h1>


                        <p className={styles.intro}>
                            {description}
                        </p>


                        <span
                            className={styles.divider}
                            aria-hidden="true"
                        />

                    </header>


                    {/* Article cover */}

                    <figure className={styles.cover}>
                        <img
                            src={image}
                            alt=""
                            decoding="async"
                            className={styles.coverImage}
                        />

                        {imageLabel && (
                            <figcaption className={styles.previewLabel}>
                                {imageLabel}
                            </figcaption>
                        )}
                    </figure>



                    {/* Article content */}

                    <div className={styles.articleBody}>

                        {content.map((section, index) => (

                            <section

                                key={index}

                                className={styles.contentSection}

                            >

                                <h2
                                    className={styles.contentHeading}
                                >

                                    {section.heading}

                                </h2>


                                {section.paragraphs.map(
                                    (paragraph, paragraphIndex) => (

                                        <p
                                            key={paragraphIndex}
                                            className={styles.paragraph}
                                        >

                                            {paragraph}

                                        </p>

                                    )
                                )}

                            </section>

                        ))}


                        {content.length === 0 && (

                            <p className={styles.paragraph}>

                                No additional details are
                                available for this update yet.

                            </p>

                        )}


                        {isPlaceholder && (

                            <aside className={styles.articleNote}>

                                <strong>
                                    Development Notice
                                </strong>

                                <p>

                                    This article contains
                                    preliminary information.
                                    Game features and visual
                                    materials may change
                                    during development.

                                </p>

                            </aside>

                        )}

                    </div>

                </article>


                {/* Related articles */}

                {relatedArticles.length > 0 && (

                    <section

                        className={styles.relatedSection}

                        aria-labelledby="related-articles-title"

                    >

                        <Reveal className={styles.relatedHeading}>

                            <span className={styles.eyebrow}>
                                Keep exploring
                            </span>

                            <h2

                                id="related-articles-title"

                                className={styles.sectionTitle}

                            >

                                Related Articles

                            </h2>

                            <span
                                className={styles.divider}
                                aria-hidden="true"
                            />

                        </Reveal>


                        <Reveal
                            className={styles.relatedGrid}
                            distance={16}
                            delay={0.08}
                        >

                            {relatedArticles.map(item => (

                                <NewsCard

                                    key={item.slug}

                                    article={item}

                                    archiveSearch={archiveSearch}

                                />

                            ))}

                        </Reveal>

                    </section>

                )}


                {/* Bottom navigation */}

                <div className={styles.actions}>

                    <Button

                        to="/news"

                        variant="outline"

                        size="lg"

                    >

                        VIEW ALL NEWS

                        <ArrowRight size={22} />

                    </Button>

                </div>

            </div>

        </section>

    );

}
