
import { useId, useRef, useState } from 'react';

import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y } from 'swiper/modules';

import { useReducedMotion } from 'motion/react';

import {
    ChevronLeft,
    ChevronRight,
    Maximize2,
    X
} from 'lucide-react';

import 'swiper/css';

import styles from './GallerySlider.module.css';


const galleryBreakpoints = {

    768: {
        slidesPerView: 1.4,
        spaceBetween: 24
    },

    1024: {
        slidesPerView: 1.6,
        spaceBetween: 32
    },

    1440: {
        slidesPerView: 1.8,
        spaceBetween: 40
    }

};


export default function GallerySlider({
    images = []
}) {

    const swiperRef = useRef(null);
    const dialogRef = useRef(null);
    const triggerRef = useRef(null);

    const dialogTitleId = useId();

    const initialIndex = images.length > 1 ? 1 : 0;

    const [activeIndex, setActiveIndex] =
        useState(initialIndex);

    const [previewIndex, setPreviewIndex] =
        useState(null);

    const shouldReduceMotion = useReducedMotion();


    const activeImage = images[activeIndex];

    const previewImage = previewIndex !== null
        ? images[previewIndex]
        : null;


    // Slider navigation

    function goToSlide(index) {

        swiperRef.current?.slideTo(index);

    }


    function previousSlide() {

        swiperRef.current?.slidePrev();

    }


    function nextSlide() {

        swiperRef.current?.slideNext();

    }


    // Lightbox controls

    function openLightbox(index, trigger) {

        triggerRef.current = trigger;

        setPreviewIndex(index);

        dialogRef.current?.showModal();

    }


    function closeLightbox() {

        dialogRef.current?.close();

    }


    function handleDialogClose() {

        setPreviewIndex(null);

        triggerRef.current?.focus();

    }


    function changePreview(direction) {

        setPreviewIndex(previous => {

            if (previous === null) {
                return null;
            }

            return Math.max(
                0,
                Math.min(
                    images.length - 1,
                    previous + direction
                )
            );

        });

    }


    function handleDialogKeyDown(event) {

        if (event.key === 'ArrowLeft') {

            event.preventDefault();

            changePreview(-1);

        }

        if (event.key === 'ArrowRight') {

            event.preventDefault();

            changePreview(1);

        }

    }


    function formatNumber(number) {

        return String(number).padStart(2, '0');

    }


    if (images.length === 0) {

        return (
            <p className={styles.emptyState}>
                No gallery images available.
            </p>
        );

    }


    return (

        <div className={styles.gallery}>


            {/* Main gallery slider */}

            <Swiper

                className={styles.slider}

                modules={[A11y]}

                initialSlide={initialIndex}

                slidesPerView={1.12}

                spaceBetween={12}

                centeredSlides={true}

                breakpoints={galleryBreakpoints}

                speed={shouldReduceMotion ? 0 : 600}

                loop={false}

                watchOverflow={true}

                onSwiper={swiper => {
                    swiperRef.current = swiper;
                }}

                onSlideChange={swiper => {
                    setActiveIndex(swiper.activeIndex);
                }}

                a11y={{
                    enabled: true,
                    containerMessage: 'Game media gallery'
                }}

            >

                {images.map((image, index) => (

                    <SwiperSlide key={image.id}>

                        {({ isActive }) => (

                            <button

                                type="button"

                                className={styles.slideButton}

                                tabIndex={isActive ? 0 : -1}

                                aria-label={
                                    isActive
                                        ? `Open ${image.title}`
                                        : `Show ${image.title}`
                                }

                                onClick={event => {

                                    if (isActive) {

                                        openLightbox(
                                            index,
                                            event.currentTarget
                                        );

                                    } else {

                                        goToSlide(index);

                                    }

                                }}

                            >

                                <picture className={styles.imagePicture}>
                                    {image.mobileSrc && (
                                        <source
                                            media="(max-width: 767px)"
                                            srcSet={image.mobileSrc}
                                        />
                                    )}
                                    <img

                                        src={image.src}

                                        alt={image.alt}

                                        loading="lazy"

                                        decoding="async"

                                        draggable={false}

                                        className={styles.image}

                                    />
                                </picture>


                                {image.isPlaceholder && (

                                    <span
                                        className={styles.previewLabel}
                                    >
                                        Development Preview
                                    </span>

                                )}


                                <span

                                    className={styles.expandIcon}

                                    aria-hidden="true"

                                >

                                    <Maximize2 size={22} />

                                </span>

                            </button>

                        )}

                    </SwiperSlide>

                ))}

            </Swiper>


            {/* Active image information */}

            <div className={styles.information}>

                <h3 className={styles.imageTitle}>

                    {activeImage?.title}

                </h3>


                <span

                    className={styles.counter}

                    aria-live="polite"

                    aria-atomic="true"

                >

                    <span>
                        {formatNumber(activeIndex + 1)}
                    </span>

                    {' / '}

                    {formatNumber(images.length)}

                </span>

            </div>


            {/* Custom slider controls */}

            <div className={styles.controls}>

                <button

                    type="button"

                    className={styles.controlButton}

                    onClick={previousSlide}

                    disabled={activeIndex === 0}

                    aria-label="Previous gallery image"

                >

                    <ChevronLeft size={24} />

                </button>


                <div className={styles.pagination}>

                    {images.map((image, index) => (

                        <button

                            key={image.id}

                            type="button"

                            className={[
                                styles.paginationButton,
                                activeIndex === index
                                    ? styles.paginationActive
                                    : ''
                            ].filter(Boolean).join(' ')}

                            onClick={() => goToSlide(index)}

                            aria-label={
                                `Show image ${index + 1}`
                            }

                            aria-current={
                                activeIndex === index
                                    ? 'true'
                                    : undefined
                            }

                        >

                            <span />

                        </button>

                    ))}

                </div>


                <button

                    type="button"

                    className={styles.controlButton}

                    onClick={nextSlide}

                    disabled={
                        activeIndex === images.length - 1
                    }

                    aria-label="Next gallery image"

                >

                    <ChevronRight size={24} />

                </button>

            </div>


            {/* Gallery Lightbox */}

            <dialog

                ref={dialogRef}

                className={styles.lightbox}

                aria-labelledby={dialogTitleId}

                onClose={handleDialogClose}

                onKeyDown={handleDialogKeyDown}

                onClick={event => {

                    if (
                        event.target === event.currentTarget
                    ) {

                        closeLightbox();

                    }

                }}

            >

                <div className={styles.lightboxInner}>

                    <div className={styles.lightboxHeader}>

                        <h2

                            id={dialogTitleId}

                            className={styles.lightboxTitle}

                        >

                            {previewImage?.title || 'Gallery'}

                        </h2>


                        <button

                            type="button"

                            className={styles.controlButton}

                            onClick={closeLightbox}

                            aria-label="Close image preview"

                        >

                            <X size={24} />

                        </button>

                    </div>


                    {previewImage && (

                        <img

                            src={previewImage.src}

                            alt={previewImage.alt}

                            className={styles.lightboxImage}

                        />

                    )}


                    <div className={styles.lightboxControls}>

                        <button

                            type="button"

                            className={styles.controlButton}

                            onClick={() => changePreview(-1)}

                            disabled={
                                previewIndex === null ||
                                previewIndex === 0
                            }

                            aria-label="Previous preview image"

                        >

                            <ChevronLeft size={24} />

                        </button>


                        <span

                            className={styles.counter}

                            aria-live="polite"

                        >

                            {previewIndex !== null
                                ? formatNumber(previewIndex + 1)
                                : '00'}

                            {' / '}

                            {formatNumber(images.length)}

                        </span>


                        <button

                            type="button"

                            className={styles.controlButton}

                            onClick={() => changePreview(1)}

                            disabled={
                                previewIndex === null ||
                                previewIndex === images.length - 1
                            }

                            aria-label="Next preview image"

                        >

                            <ChevronRight size={24} />

                        </button>

                    </div>

                </div>

            </dialog>

        </div>

    );

}
