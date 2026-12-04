
import styles from './NewsCard.module.css';
import { Link } from 'react-router';

export default function NewsCard({ article, archiveSearch = '' }) {

    const {
        title,
        category,
        image,
        description,
        date,
        isPlaceholder
    } = article;

    return (


            <Link

                to={`/news/${article.slug}${archiveSearch}`}

                className={`${styles.card} ${styles.cardLink}`}

                aria-label={`Read article: ${article.title}`}

            >


            {/* Article image */}

            <div className={styles.imageWrapper}>

                <img
                    src={image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className={styles.image}
                />

                {isPlaceholder && (

                    <span className={styles.previewLabel}>
                        Preview
                    </span>

                )}

            </div>


            {/* Article content */}

            <div className={styles.content}>

                <div className={styles.metadata}>

                    <span className={styles.category}>
                        {category}
                    </span>

                    {date && (

                        <time
                            dateTime={date}
                            className={styles.date}
                        >
                            {new Intl.DateTimeFormat('en-US', {
                                dateStyle: 'medium',
                                timeZone: 'UTC'
                            }).format(new Date(date))}
                        </time>

                    )}

                </div>


                <h3 className={styles.title}>
                    {title}
                </h3>


                <p className={styles.description}>
                    {description}
                </p>

            </div>

        </Link>

    );

}
