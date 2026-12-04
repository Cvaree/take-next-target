
import { Link, NavLink } from 'react-router';

import styles from './Footer.module.css';

const footerLinks = [
    { label: 'News', path: '/news' },
    { label: 'Credits', path: '/credits' },
    { label: 'Contact Us', path: '/contact' },
    { label: 'Service Status', path: '/service-status' }
];

const socialLinks = [
    {
        name: 'Facebook',
        icon: '/assets/logos/facebook.png',
        url: null
    },
    {
        name: 'Twitter',
        icon: '/assets/logos/twitter.png',
        url: null
    },
    {
        name: 'YouTube',
        icon: '/assets/logos/youtube.png',
        url: null
    },
    {
        name: 'Instagram',
        icon: '/assets/logos/instagram.png',
        url: null
    }
];

export default function Footer() {

    const hasSocialLinks = socialLinks.some(
        social => Boolean(social.url)
    );

    const getLinkClassName = ({ isActive }) => {

        return [
            styles.footerLink,
            isActive ? styles.active : ''
        ].filter(Boolean).join(' ');

    };

    return (

        <footer className={styles.footer}>

            <div className={`container ${styles.footerInner}`}>

                {/* Footer logo */}

                <Link
                    to="/"
                    className={styles.footerLogo}
                    aria-label="Take Next Target - Home"
                >

                    <img
                        src="/assets/logos/TakeNextLogo.png"
                        alt="Take Next Target"
                        loading="lazy"
                    />

                </Link>


                {/* Middle section */}

                <div className={styles.footerMiddle}>

                    <nav aria-label="Footer navigation">

                        <ul className={styles.footerMenu}>

                            {footerLinks.map(link => (

                                <li key={link.path}>

                                    <NavLink
                                        to={link.path}
                                        className={getLinkClassName}
                                    >
                                        {link.label}
                                    </NavLink>

                                </li>

                            ))}

                        </ul>

                    </nav>

                    <div className={styles.footerInformation}>

                        <p className={styles.gameStatus}>
                            Take Next Target — Game in development.
                        </p>

                        <p className={styles.footerDescription}>
                            Follow the development and discover
                            what's next.
                        </p>

                    </div>

                </div>


                {/* Social media */}

                <div className={styles.socialMedia}>

                    <h2 className={styles.socialTitle}>
                        Join the Conversation
                    </h2>

                    <ul className={styles.socialIcons}>

                        {socialLinks.map(social => (

                            <li key={social.name}>

                                {social.url ? (

                                    <a
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={styles.socialLink}
                                        aria-label={social.name}
                                    >

                                        <img
                                            src={social.icon}
                                            alt=""
                                            loading="lazy"
                                        />

                                    </a>

                                ) : (

                                    <span
                                        className={styles.socialUnavailable}
                                        title={`${social.name} link unavailable`}
                                    >

                                        <img
                                            src={social.icon}
                                            alt={social.name}
                                            loading="lazy"
                                        />

                                    </span>

                                )}

                            </li>

                        ))}

                    </ul>

                    {!hasSocialLinks && (

                        <p className={styles.socialNote}>
                            Social links unavailable
                        </p>

                    )}

                </div>

            </div>

        </footer>

    );
}
