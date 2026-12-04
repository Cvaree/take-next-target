
import { ArrowRight } from 'lucide-react';

import NewsSlider from '../../components/news/NewsSlider';
import Button from '../../components/ui/Button';

import { news } from '../../data/news';

import styles from './NewsSection.module.css';

export default function NewsSection() {

    return (

        <section

            className={`section ${styles.newsSection}`}

            aria-labelledby="news-section-title"

        >

            <div className={`container ${styles.inner}`}>

                {/* Section heading */}

                <div className={styles.heading}>

                    <span className={styles.eyebrow}>
                        Stay up to date
                    </span>

                    <h2

                        id="news-section-title"

                        className={styles.title}

                    >

                        Latest News

                    </h2>

                    <span

                        className={styles.divider}

                        aria-hidden="true"

                    />

                </div>


                {/* News slider */}

                <NewsSlider articles={news} />


                {/* See all news button */}

                <div className={styles.actions}>

                    <Button

                        to="/news"

                        variant="outline"

                        size="lg"

                    >

                        SEE ALL NEWS

                        <ArrowRight size={22} />

                    </Button>

                </div>

            </div>

        </section>

    );

}
