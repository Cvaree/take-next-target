
import GallerySlider from '../../components/gallery/GallerySlider';

import { galleryImages } from '../../data/gallery';

import styles from './GallerySection.module.css';

import Reveal from '../../components/animations/Reveal';

export default function GallerySection() {

    return (

        <section

            className={`section ${styles.gallerySection}`}

            aria-labelledby="gallery-section-title"

        >

            <div className={`container ${styles.inner}`}>

                {/* Section heading */}

                <Reveal className={styles.heading}>

                    <span className={styles.eyebrow}>
                        Explore the world
                    </span>


                    <h2

                        id="gallery-section-title"

                        className={styles.title}

                    >

                        Gallery

                    </h2>


                    <span

                        className={styles.divider}

                        aria-hidden="true"

                    />

                </Reveal>


                {/* Gallery slider */}

                <Reveal
                    distance={16}
                    duration={0.7}
                    delay={0.08}
                >
                    <GallerySlider images={galleryImages} />
                </Reveal>

            </div>

        </section>

    );

}
