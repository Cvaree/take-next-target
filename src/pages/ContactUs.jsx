
import { useState } from 'react';

import {
    Mail,
    MessageSquare,
    Briefcase,
    MessagesSquare,
    ArrowRight,
    ArrowUpRight,
    CheckCircle,
    Info
} from 'lucide-react';

import PageBanner from '../components/ui/PageBanner';
import Button from '../components/ui/Button';

import {
    contactConfig,
    inquiryTypes
} from '../data/contact';

import styles from './ContactUs.module.css';

import Reveal from '../components/animations/Reveal';


const initialFormData = {
    name: '',
    email: '',
    inquiry: '',
    subject: '',
    message: ''
};


const inquiryIcons = {
    general: Mail,
    feedback: MessageSquare,
    business: Briefcase
};


/* ==============================
   FIELD VALIDATION
============================== */

function validateField(name, value) {

    const trimmedValue = value.trim();

    switch (name) {

        case 'name':

            if (trimmedValue.length < 2) {
                return 'Please enter your full name.';
            }

            if (trimmedValue.length > 80) {
                return 'Name cannot exceed 80 characters.';
            }

            break;


        case 'email':

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedValue)) {
                return 'Please enter a valid email address.';
            }

            if (trimmedValue.length > 254) {
                return 'Email address is too long.';
            }

            break;


        case 'inquiry':

            if (!inquiryTypes.some(
                type => type.id === trimmedValue
            )) {
                return 'Please select an inquiry type.';
            }

            break;


        case 'subject':

            if (trimmedValue.length < 5) {
                return 'Subject must contain at least 5 characters.';
            }

            if (trimmedValue.length > 120) {
                return 'Subject cannot exceed 120 characters.';
            }

            break;


        case 'message':

            if (trimmedValue.length < 20) {
                return 'Message must contain at least 20 characters.';
            }

            if (value.length > 2000) {
                return 'Message cannot exceed 2000 characters.';
            }

            break;


        default:
            break;

    }

    return '';

}


/* ==============================
   FORM VALIDATION
============================== */

function validateForm(formData) {

    const nextErrors = {};

    Object.entries(formData).forEach(([name, value]) => {

        const error = validateField(name, value);

        if (error) {
            nextErrors[name] = error;
        }

    });

    return nextErrors;

}


/* ==============================
   CONTACT PAGE
============================== */

export default function ContactUs() {

    const [formData, setFormData] =
        useState(initialFormData);

    const [errors, setErrors] =
        useState({});

    const [status, setStatus] =
        useState('idle');


    /* Handle input changes */

    function handleChange(event) {

        const { name, value } = event.target;

        setFormData(previous => ({

            ...previous,

            [name]: value

        }));


        // Update an already displayed field error.

        setErrors(previous => {

            if (!previous[name]) {
                return previous;
            }

            const nextErrors = { ...previous };

            const error = validateField(name, value);

            if (error) {

                nextErrors[name] = error;

            } else {

                delete nextErrors[name];

            }

            return nextErrors;

        });


        setStatus('idle');

    }


    /* Validate individual fields on blur */

    function handleBlur(event) {

        const { name, value } = event.target;

        const error = validateField(name, value);

        setErrors(previous => {

            const nextErrors = { ...previous };

            if (error) {

                nextErrors[name] = error;

            } else {

                delete nextErrors[name];

            }

            return nextErrors;

        });

    }


    /* Handle form submission */

    function handleSubmit(event) {

        event.preventDefault();

        const nextErrors = validateForm(formData);

        setErrors(nextErrors);


        if (Object.keys(nextErrors).length > 0) {

            setStatus('invalid');

            const firstInvalidField =
                Object.keys(nextErrors)[0];

            event.currentTarget.elements
                .namedItem(firstInvalidField)
                ?.focus();

            return;

        }


        // Frontend validation completed.
        // No message is transmitted at this stage.

        setStatus('validated');

    }


    /* Generate common input properties */

    function getFieldProps(name) {

        return {

            id: `contact-${name}`,

            name,

            value: formData[name],

            onChange: handleChange,

            onBlur: handleBlur,

            required: true,

            'aria-invalid': Boolean(errors[name]),

            'aria-describedby': errors[name]

                ? `contact-${name}-error`

                : undefined,

            className: [
                styles.input,

                errors[name]
                    ? styles.invalidInput
                    : ''

            ].filter(Boolean).join(' ')

        };

    }


    /* Render field validation message */

    function renderError(name) {

        if (!errors[name]) {
            return null;
        }

        return (

            <span

                id={`contact-${name}-error`}

                className={styles.fieldError}

            >

                {errors[name]}

            </span>

        );

    }


    return (

        <>

            {/* PAGE BANNER */}

            <PageBanner

                title="Contact Us"

                eyebrow="Get in touch"

                subtitle="Questions, feedback or business inquiries? We'd love to hear from you."

                backgroundImage="/assets/artwork/promotional/contact-us-banner.webp"

                size="contact"

            />


            {/* CONTACT SECTION */}

            <section

                className={`section ${styles.contactSection}`}

                aria-labelledby="contact-title"

            >

                <div className={`container ${styles.contactGrid}`}>

                    {/* CONTACT INFORMATION */}

                    <div className={styles.contactInfo}>

                        <Reveal
                            className={styles.heading}
                            direction="fade"
                            duration={0.45}
                        >

                            <span className={styles.eyebrow}>
                                Connect with us
                            </span>

                            <h2

                                id="contact-title"

                                className={styles.sectionTitle}

                            >
                                Let's Talk
                            </h2>

                            <span

                                className={styles.divider}

                                aria-hidden="true"

                            />

                            <p className={styles.description}>

                                Get in touch with the team behind
                                Take Next Target. Whether you
                                have a question, an idea or a
                                collaboration proposal, we would
                                like to hear from you.

                            </p>

                        </Reveal>


                        {/* Inquiry cards */}

                        <div className={styles.inquiryList}>

                            {inquiryTypes.map(inquiry => {

                                const Icon =
                                    inquiryIcons[inquiry.id];

                                return (

                                    <article

                                        key={inquiry.id}

                                        className={styles.inquiryCard}

                                    >

                                        <div

                                            className={styles.inquiryIcon}

                                            aria-hidden="true"

                                        >

                                            <Icon size={24} />

                                        </div>


                                        <div className={styles.inquiryContent}>

                                            <h3>
                                                {inquiry.title}
                                            </h3>

                                            <p>
                                                {inquiry.description}
                                            </p>

                                        </div>

                                    </article>

                                );

                            })}

                        </div>


                        {/* Official email */}

                        <div className={styles.emailInfo}>

                            <Mail size={22} aria-hidden="true" />

                            <div>

                                <h3>Contact Email</h3>

                                {contactConfig.email ? (

                                    <a href={`mailto:${contactConfig.email}`}>

                                        {contactConfig.email}

                                    </a>

                                ) : (

                                    <p>
                                        Official contact address
                                        is not available yet.
                                    </p>

                                )}

                            </div>

                        </div>

                    </div>


                    {/* CONTACT FORM */}

                    <div className={styles.formPanel}>

                        <div className={styles.heading}>

                            <h2 className={styles.formTitle}>
                                Send Us a Message
                            </h2>

                            <p className={styles.formIntro}>
                                All fields are required.
                            </p>

                        </div>


                        <form

                            className={styles.form}

                            onSubmit={handleSubmit}

                            noValidate

                        >

                            {/* Full name */}

                            <div className={styles.field}>

                                <label htmlFor="contact-name">

                                    Full Name <span>*</span>

                                </label>

                                <input

                                    {...getFieldProps('name')}

                                    type="text"

                                    placeholder="Your full name"

                                    autoComplete="name"

                                    maxLength={80}

                                />

                                {renderError('name')}

                            </div>


                            {/* Email */}

                            <div className={styles.field}>

                                <label htmlFor="contact-email">

                                    Email Address <span>*</span>

                                </label>

                                <input

                                    {...getFieldProps('email')}

                                    type="email"

                                    placeholder="you@example.com"

                                    autoComplete="email"

                                    maxLength={254}

                                />

                                {renderError('email')}

                            </div>


                            {/* Inquiry type */}

                            <div className={styles.field}>

                                <label htmlFor="contact-inquiry">

                                    Inquiry Type <span>*</span>

                                </label>

                                <select

                                    {...getFieldProps('inquiry')}

                                >

                                    <option value="" disabled>

                                        Select an inquiry type

                                    </option>

                                    {inquiryTypes.map(inquiry => (

                                        <option

                                            key={inquiry.id}

                                            value={inquiry.id}

                                        >

                                            {inquiry.title}

                                        </option>

                                    ))}

                                </select>

                                {renderError('inquiry')}

                            </div>


                            {/* Subject */}

                            <div className={styles.field}>

                                <label htmlFor="contact-subject">

                                    Subject <span>*</span>

                                </label>

                                <input

                                    {...getFieldProps('subject')}

                                    type="text"

                                    placeholder="What is your message about?"

                                    maxLength={120}

                                />

                                {renderError('subject')}

                            </div>


                            {/* Message */}

                            <div className={styles.field}>

                                <label htmlFor="contact-message">

                                    Message <span>*</span>

                                </label>

                                <textarea

                                    {...getFieldProps('message')}

                                    aria-describedby={
                                        errors.message
                                            ? 'contact-message-error contact-message-count'
                                            : 'contact-message-count'
                                    }

                                    placeholder="Write your message..."

                                    rows={6}

                                    maxLength={2000}

                                />


                                <div className={styles.fieldFooter}>

                                    {renderError('message')}

                                    <span

                                        id="contact-message-count"

                                        className={styles.characterCount}

                                    >

                                        {formData.message.length} / 2000

                                    </span>

                                </div>

                            </div>


                            {/* Submit button */}

                            <Button

                                type="submit"

                                variant="primary"

                                size="lg"

                                fullWidth

                            >

                                CHECK MESSAGE

                                <CheckCircle size={20} />

                            </Button>


                            {/* Form status */}

                            <div

                                role="status"

                                aria-live="polite"

                            >

                                {status === 'invalid' && (

                                    <p className={styles.errorStatus}>

                                        Please review the highlighted fields.

                                    </p>

                                )}


                                {status === 'validated' && (

                                    <div className={styles.validationStatus}>

                                        <Info

                                            size={22}

                                            aria-hidden="true"

                                        />

                                        <div>

                                            <strong>

                                                Message validated

                                            </strong>

                                            <p>

                                                Your message is valid.
                                                Message delivery is not
                                                available yet. Nothing
                                                has been sent.

                                            </p>

                                        </div>

                                    </div>

                                )}

                            </div>


                            <p className={styles.formNotice}>

                                Message delivery is not available
                                yet. This form currently validates
                                your input only.

                            </p>

                        </form>

                    </div>

                </div>

            </section>


            {/* DISCORD SECTION */}

            <section

                className={`section ${styles.discordSection}`}

                aria-labelledby="discord-title"

            >

                <div className="container">

                    <Reveal
                        className={styles.discordPanel}
                        distance={16}
                    >

                        <div

                            className={styles.discordVisual}

                            aria-hidden="true"

                        >

                            <MessagesSquare strokeWidth={1.5} />

                        </div>


                        <div className={styles.discordContent}>

                            <span className={styles.eyebrow}>

                                Be part of the community

                            </span>

                            <h2

                                id="discord-title"

                                className={styles.sectionTitle}

                            >

                                Join the Conversation

                            </h2>

                            <p className={styles.description}>

                                Connect with other players, discuss
                                Take Next Target and follow future
                                development updates through the
                                game's community.

                            </p>

                        </div>


                        <div className={styles.discordAction}>

                            <Button

                                variant="outline"

                                size="lg"

                                href={
                                    contactConfig.discordUrl
                                        || undefined
                                }

                                disabled={!contactConfig.discordUrl}

                                target="_blank"

                                rel="noopener noreferrer"

                            >

                                JOIN DISCORD

                                <ArrowUpRight size={20} />

                            </Button>

                            {!contactConfig.discordUrl && (

                                <span className={styles.unavailableNote}>

                                    Discord invite link unavailable

                                </span>

                            )}

                        </div>

                    </Reveal>

                </div>

            </section>


            {/* DEVELOPMENT TEAM */}

            <section

                className={`section ${styles.teamSection}`}

                aria-labelledby="contact-team-title"

            >

                <Reveal className={`container ${styles.teamContent}`}>

                    <img

                        src="/assets/logos/TakeNextLogo.png"

                        alt=""

                        className={styles.teamLogo}

                        loading="lazy"

                        decoding="async"

                    />


                    <span className={styles.eyebrow}>

                        Behind the game

                    </span>


                    <h2

                        id="contact-team-title"

                        className={styles.sectionTitle}

                    >

                        Take Next Target Team

                    </h2>


                    <span

                        className={styles.divider}

                        aria-hidden="true"

                    />


                    <p className={styles.description}>

                        Stay informed about the game and discover
                        the latest previews and development
                        announcements.

                    </p>


                    <Button

                        to="/news"

                        variant="outline"

                        size="lg"

                    >

                        EXPLORE NEWS

                        <ArrowRight size={22} />

                    </Button>

                </Reveal>

            </section>

        </>

    );

}
