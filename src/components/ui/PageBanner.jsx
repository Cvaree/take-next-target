
import styles from './PageBanner.module.css';

export default function PageBanner({
    title,
    subtitle,
    eyebrow = 'Take Next Target',
    backgroundImage,
    size = 'md',
    children
}) {

    const bannerClassName = [

        styles.banner,
        styles[size]

    ].filter(Boolean).join(' ');

    return (

        <section className={bannerClassName}>

            {/* Background image */}

            {backgroundImage && (

                <img
                    src={backgroundImage}
                    alt=""
                    className={styles.backgroundImage}
                    loading="eager"
                    fetchPriority="high"
                />

            )}


            {/* Background overlay */}

            <div
                className={styles.overlay}
                aria-hidden="true"
            />


            {/* Banner content */}

            <div className={`container ${styles.content}`}>

                {eyebrow && (

                    <span className={styles.eyebrow}>
                        {eyebrow}
                    </span>

                )}

                <h1 className={styles.title}>
                    {title}
                </h1>

                <span
                    className={styles.divider}
                    aria-hidden="true"
                />

                {subtitle && (

                    <p className={styles.subtitle}>
                        {subtitle}
                    </p>

                )}

                {children && (

                    <div className={styles.actions}>
                        {children}
                    </div>

                )}

            </div>

        </section>

    );

}
