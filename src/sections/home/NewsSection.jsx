
import { ArrowRight } from 'lucide-react';

import Button from '../../components/ui/Button';

import { lazy } from 'react';

import DeferredSlider from '../../components/ui/DeferredSlider';

import { news } from '../../data/news';

import styles from './NewsSection.module.css';

import Reveal from '../../components/animations/Reveal';

const NewsSlider = lazy(
    () => import('../../components/news/NewsSlider')
);

export default function NewsSection() {

    return (

        <section

            className={`section ${styles.newsSection}`}

            aria-labelledby="news-section-title"

        >

            <div className={`container ${styles.inner}`}>

                {/* Section heading */}

                <Reveal className={styles.heading}>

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

                </Reveal>


                {/* News slider */}

                <Reveal
                    distance={16}
                    delay={0.08}
                >

                    <DeferredSlider placeholderHeight={450}>

                        <NewsSlider articles={news} />

                    </DeferredSlider>

                </Reveal>


                {/* See all news button */}

                <Reveal
                    className={styles.actions}
                    direction="fade"
                    duration={0.45}
                >

                    <Button

                        to="/news"

                        variant="outline"

                        size="lg"

                    >

                        SEE ALL NEWS

                        <ArrowRight size={22} />

                    </Button>

                </Reveal>

            </div>

        </section>

    );

}
