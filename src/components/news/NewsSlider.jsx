
import { Swiper, SwiperSlide } from 'swiper/react';

import {
    Navigation,
    Pagination,
    A11y,
    Keyboard
} from 'swiper/modules';

import { useReducedMotion } from 'motion/react';

import NewsCard from './NewsCard';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import styles from './NewsSlider.module.css';


const sliderBreakpoints = {

    768: {
        slidesPerView: 2,
        spaceBetween: 24
    },

    1024: {
        slidesPerView: 3,
        spaceBetween: 24
    },

    1440: {
        slidesPerView: 3,
        spaceBetween: 32
    }

};


export default function NewsSlider({ articles = [] }) {

    const shouldReduceMotion = useReducedMotion();

    if (articles.length === 0) {

        return (

            <p className={styles.emptyState}>
                No news available at the moment.
            </p>

        );

    }


    return (

        <Swiper

            className={styles.slider}

            modules={[
                Navigation,
                Pagination,
                A11y,
                Keyboard
            ]}

            slidesPerView={1}

            slidesPerGroup={1}

            spaceBetween={16}

            breakpoints={sliderBreakpoints}

            speed={shouldReduceMotion ? 0 : 500}

            navigation

            pagination={{
                clickable: true
            }}

            keyboard={{
                enabled: true,
                onlyInViewport: true
            }}

            a11y={{
                enabled: true,
                prevSlideMessage: 'Previous news article',
                nextSlideMessage: 'Next news article',
                paginationBulletMessage:
                    'Go to slide {{index}}'
            }}

            watchOverflow={true}

            loop={false}

        >

            {articles.map(article => (

                <SwiperSlide

                    key={article.id}

                    className={styles.slide}

                >

                    <NewsCard article={article} />

                </SwiperSlide>

            ))}

        </Swiper>

    );

}
