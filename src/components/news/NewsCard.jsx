
import styles from './NewsCard.module.css';
import { getNewsImageLabel } from '../../data/news';
import { Link } from 'react-router';

export default function NewsCard({ article, archiveSearch = '' }) {

    const {
        title,
        category,
        image,
        mobileImage,
        description,
        date,
        isPlaceholder
    } = article;

    const imageLabel = getNewsImageLabel(article)
    ?? (isPlaceholder ? 'Preview' : null);

    const parsedDate = date ? new Date(date) : null;

    const hasValidDate =
    parsedDate !== null &&
    !Number.isNaN(parsedDate.getTime());

    return (


            <Link

                to={`/news/${article.slug}${archiveSearch}`}

                className={styles.card}

                aria-label={`Read article: ${article.title}`}

            >


            {/* Article image */}

            <div className={styles.imageWrapper}>

                <picture className={styles.imagePicture}>
                    {mobileImage && (
                        <source
                            media="(max-width: 767px)"
                            srcSet={mobileImage}
                        />
                    )}
                    <img
                        src={image}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className={styles.image}
                    />
                </picture>

                {imageLabel && (
                    <span className={styles.previewLabel}>
                        {imageLabel}
                    </span>
                )}

            </div>


            {/* Article content */}

            <div className={styles.content}>

                <div className={styles.metadata}>

                    <span className={styles.category}>
                        {category}
                    </span>

                    {hasValidDate  && (

                        <time
                            dateTime={date}
                            className={styles.date}
                        >
                            {new Intl.DateTimeFormat('en-US', {
                                dateStyle: 'medium',
                                timeZone: 'UTC'
                            }).format(parsedDate)}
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
