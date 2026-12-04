
import { Link } from 'react-router';

import styles from './Button.module.css';

export default function Button({
    children,
    variant = 'primary',
    size = 'md',
    to,
    href,
    type = 'button',
    disabled = false,
    fullWidth = false,
    className = '',
    ...props
}) {

    const buttonClassName = [

        styles.button,
        styles[variant],
        styles[size],

        fullWidth ? styles.fullWidth : '',

        className

    ].filter(Boolean).join(' ');


    // Disabled button

    if (disabled) {

        return (
            <button
                {...props}
                type="button"
                className={buttonClassName}
                disabled
            >
                {children}
            </button>
        );

    }


    // Internal navigation

    if (to) {

        return (
            <Link
                {...props}
                to={to}
                className={buttonClassName}
            >
                {children}
            </Link>
        );

    }


    // External link

    if (href) {

        return (
            <a
                {...props}
                href={href}
                className={buttonClassName}
            >
                {children}
            </a>
        );

    }


    // Standard button

    return (
        <button
            {...props}
            type={type}
            className={buttonClassName}
        >
            {children}
        </button>
    );

}
