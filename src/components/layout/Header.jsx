
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { ChevronDown, Menu, X } from 'lucide-react';
import { platforms } from '../../data/platforms';

import styles from './Header.module.css';
import Button from '../ui/Button';


const mainLinks = [
    { label: 'News', path: '/news' },
    { label: 'Community', path: '/community' },
    { label: 'Champions', path: '/champions' }
];

const aboutLinks = [
    { label: 'About Game', path: '/about-game' },
    { label: 'Credits', path: '/credits' },
    { label: 'Dev info', path: '/dev-info' },
    { label: 'Contact', path: '/contact' },
    { label: 'Service Status', path: '/service-status' }
];

export default function Header() {

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isAboutOpen, setIsAboutOpen] = useState(false);

    const headerRef = useRef(null);
    const menuButtonRef = useRef(null);
    const aboutButtonRef = useRef(null);

    const location = useLocation();

    const isAboutActive = aboutLinks.some(
        link => location.pathname === link.path
    );

    const closeNavigation = () => {
        setIsMenuOpen(false);
        setIsAboutOpen(false);
    };

    const toggleMenu = () => {
        setIsMenuOpen(previous => !previous);
        setIsAboutOpen(false);
    };

    // Zatvaranje navigacije klikom izvan Header-a
    // ili pritiskom na Escape.
    useEffect(() => {

        function handleOutsideClick(event) {

            if (
                headerRef.current &&
                !headerRef.current.contains(event.target)
            ) {
                setIsMenuOpen(false);
                setIsAboutOpen(false);
            }
        }

        function handleKeyDown(event) {

            if (event.key !== 'Escape') return;

            if (isAboutOpen) {

                setIsAboutOpen(false);
                aboutButtonRef.current?.focus();

            } else if (isMenuOpen) {

                setIsMenuOpen(false);
                menuButtonRef.current?.focus();
            }
        }

        document.addEventListener(
            'pointerdown',
            handleOutsideClick
        );

        document.addEventListener(
            'keydown',
            handleKeyDown
        );

        return () => {

            document.removeEventListener(
                'pointerdown',
                handleOutsideClick
            );

            document.removeEventListener(
                'keydown',
                handleKeyDown
            );
        };

    }, [isAboutOpen, isMenuOpen]);

    const getLinkClassName = ({ isActive }) => {
        return [
            styles.navLink,
            isActive ? styles.active : ''
        ].filter(Boolean).join(' ');
    };

    return (

        <header
            className={styles.header}
            ref={headerRef}
        >

            <div className={`container ${styles.headerInner}`}>

                {/* Logo */}

                <Link
                    to="/"
                    className={styles.logo}
                    onClick={closeNavigation}
                    aria-label="Take Next Target - Home"
                >
                    <img
                        src="/assets/logos/TakeNextLogo.png"
                        alt="Take Next Target"
                    />
                </Link>


                {/* Mobile menu button */}

                <button
                    type="button"
                    ref={menuButtonRef}
                    className={styles.menuToggle}
                    onClick={toggleMenu}
                    aria-expanded={isMenuOpen}
                    aria-controls="main-navigation"
                    aria-label={
                        isMenuOpen ? 'Close menu' : 'Open menu'
                    }
                >
                    {isMenuOpen
                        ? <X size={28} />
                        : <Menu size={28} />
                    }
                </button>


                {/* Main navigation */}

                <nav
                    id="main-navigation"
                    aria-label="Main navigation"
                    className={[
                        styles.navigation,
                        isMenuOpen ? styles.navigationOpen : ''
                    ].filter(Boolean).join(' ')}
                >

                    <ul className={styles.navList}>

                        {mainLinks.map(link => (

                            <li key={link.path}>

                                <NavLink
                                    to={link.path}
                                    className={getLinkClassName}
                                    onClick={closeNavigation}
                                >
                                    {link.label}
                                </NavLink>

                            </li>
                        ))}


                        {/* About Us dropdown */}

                        <li className={styles.dropdown}>

                            <button
                                type="button"
                                ref={aboutButtonRef}
                                className={[
                                    styles.dropdownButton,
                                    isAboutActive ? styles.active : ''
                                ].filter(Boolean).join(' ')}
                                onClick={() => {
                                    setIsAboutOpen(previous => !previous);
                                }}
                                aria-expanded={isAboutOpen}
                                aria-controls="about-navigation"
                            >
                                About Us

                                <ChevronDown
                                    size={18}
                                    className={
                                        isAboutOpen
                                            ? styles.chevronOpen
                                            : styles.chevron
                                    }
                                />

                            </button>

                            {isAboutOpen && (

                                <ul
                                    id="about-navigation"
                                    className={styles.dropdownMenu}
                                >

                                    {aboutLinks.map(link => (

                                        <li key={link.path}>

                                            <NavLink
                                                to={link.path}
                                                className={getLinkClassName}
                                                onClick={closeNavigation}
                                            >
                                                {link.label}
                                            </NavLink>

                                        </li>
                                    ))}

                                </ul>
                            )}

                        </li>

                    </ul>


                    {/* Wishlist CTA */}

                    <Button

                        variant="primary"

                        size="md"

                        className={styles.wishlistButton}

                        href={platforms.steam.url || undefined}

                        disabled={!platforms.steam.url}

                        target={
                            platforms.steam.url
                                ? '_blank'
                                : undefined
                        }

                        rel={
                            platforms.steam.url
                                ? 'noopener noreferrer'
                                : undefined
                        }

                        title={
                            platforms.steam.url
                                ? 'Wishlist Take Next Target on Steam'
                                : 'Wishlist link is not available yet'
                        }

                        onClick={closeNavigation}

                    >

                        WISHLIST NOW

                    </Button>


                </nav>

            </div>

        </header>
    );
}
