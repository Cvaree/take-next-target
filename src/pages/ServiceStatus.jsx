
import {

    Activity,
    Globe,
    Server,
    Users,
    Network,
    ClipboardList,
    Headphones,
    ArrowRight

} from 'lucide-react';

import PageBanner from '../components/ui/PageBanner';
import Button from '../components/ui/Button';

import {
    statusTypes,
    services,
    incidents
} from '../data/serviceStatus';

import styles from './ServiceStatus.module.css';

import Reveal from '../components/animations/Reveal';


/* ==============================
   SERVICE ICONS
============================== */

const serviceIcons = {

    website: Globe,

    'game-servers': Server,

    matchmaking: Users,

    'online-services': Network

};


/* ==============================
   STATUS VALIDATION
============================== */

function normalizeStatus(status) {

    return Object.hasOwn(statusTypes, status)

        ? status

        : 'unmonitored';

}


/* ==============================
   STATUS STATISTICS
============================== */

function getServiceStatistics(items) {

    const normalizedItems = items.map(item => ({

        ...item,

        status: normalizeStatus(item.status)

    }));


    const total = normalizedItems.length;


    const operational = normalizedItems.filter(
        item => item.status === 'operational'
    ).length;


    const unknown = normalizedItems.filter(
        item => item.status === 'unmonitored'
    ).length;


    const attention = normalizedItems.filter(
        item => [

            'degraded',
            'outage',
            'maintenance'

        ].includes(item.status)
    ).length;


    return {

        total,
        operational,
        attention,
        unknown

    };

}


/* ==============================
   OVERALL STATUS
============================== */

function getOverallStatus(stats) {

    if (stats.total === 0 || stats.unknown === stats.total) {

        return {

            title: 'Live Monitoring Unavailable',

            description:
                'Take Next Target is currently in development. Live service health information is not available yet.',

            color: '#f5a623'

        };

    }


    if (stats.attention > 0) {

        return {

            title: 'Services Require Attention',

            description:
                'One or more services have a reported issue or are undergoing maintenance. Review the individual service statuses below.',

            color: '#f59e0b'

        };

    }


    if (stats.unknown > 0) {

        return {

            title: 'Limited Status Information',

            description:
                'Status information is available for some services, while the remaining services have no reported health data.',

            color: '#9ca3af'

        };

    }


    return {

        title: 'All Listed Services Reported Operational',

        description:
            'According to the currently published status information, all listed services are operational.',

        color: '#22c55e'

    };

}


/* ==============================
   SERVICE STATUS PAGE
============================== */

export default function ServiceStatus() {

    const stats = getServiceStatistics(services);

    const overallStatus = getOverallStatus(stats);


    const summaryItems = [

        {
            id: 'total',
            value: stats.total,
            label: 'Listed Services',
            color: 'var(--color-text-primary)'
        },

        {
            id: 'operational',
            value: stats.operational,
            label: 'Operational',
            color: statusTypes.operational.color
        },

        {
            id: 'attention',
            value: stats.attention,
            label: 'Needs Attention',
            color: statusTypes.degraded.color
        },

        {
            id: 'unknown',
            value: stats.unknown,
            label: 'Unknown Status',
            color: statusTypes.unmonitored.color
        }

    ];


    return (

        <>

            {/* PAGE BANNER */}

            <PageBanner

                title="Service Status"

                eyebrow="System information"

                subtitle="Stay informed about Take Next Target online services."

                backgroundImage="/assets/artwork/promotional/service-status-banner.webp"

                size="serviceStatus"

            />


            <section

                className={`section ${styles.statusSection}`}

                aria-labelledby="overall-status-title"

            >

                <div className={`container ${styles.inner}`}>

                    {/* OVERALL SYSTEM STATUS */}

                    <div

                        className={styles.overallStatus}

                        style={{
                            '--status-color': overallStatus.color
                        }}

                    >

                        <div

                            className={styles.overallIcon}

                            aria-hidden="true"

                        >

                            <Activity size={34} />

                        </div>


                        <div className={styles.overallContent}>

                            <span className={styles.eyebrow}>
                                Development Status
                            </span>

                            <h2

                                id="overall-status-title"

                                className={styles.overallTitle}

                            >

                                {overallStatus.title}

                            </h2>


                            <p className={styles.description}>

                                {overallStatus.description}

                            </p>


                            <p className={styles.monitoringNote}>

                                This page is not connected to
                                live monitoring.

                            </p>

                        </div>

                    </div>


                    {/* STATUS STATISTICS */}

                    <div

                        className={styles.statsGrid}

                        aria-label="Service status summary"

                    >

                        {summaryItems.map(item => (

                            <div

                                key={item.id}

                                className={styles.statCard}

                                style={{
                                    '--status-color': item.color
                                }}

                            >

                                <span className={styles.statValue}>

                                    {item.value}

                                </span>


                                <span className={styles.statLabel}>

                                    {item.label}

                                </span>

                            </div>

                        ))}

                    </div>


                    {/* SERVICE COMPONENTS */}

                    <section

                        className={styles.subsection}

                        aria-labelledby="service-availability-title"

                    >

                        <div className={styles.heading}>

                            <span className={styles.eyebrow}>
                                System components
                            </span>

                            <h2

                                id="service-availability-title"

                                className={styles.sectionTitle}

                            >

                                Service Availability

                            </h2>

                            <span
                                className={styles.divider}
                                aria-hidden="true"
                            />

                        </div>


                        <ul className={styles.servicesList}>

                            {services.map(service => {

                                const Icon =
                                    serviceIcons[service.id] ?? Server;


                                const currentStatus = statusTypes[
                                    normalizeStatus(service.status)
                                ];


                                return (

                                    <li

                                        key={service.id}

                                        className={styles.serviceRow}

                                    >

                                        <div

                                            className={styles.serviceIcon}

                                            aria-hidden="true"

                                        >

                                            <Icon size={24} />

                                        </div>


                                        <div className={styles.serviceContent}>

                                            <h3 className={styles.serviceName}>

                                                {service.name}

                                            </h3>


                                            <p className={styles.serviceDescription}>

                                                {service.description}

                                            </p>

                                        </div>


                                        <div

                                            className={styles.serviceStatus}

                                            style={{
                                                '--status-color':
                                                    currentStatus.color
                                            }}

                                        >

                                            <span

                                                className={styles.statusDot}

                                                aria-hidden="true"

                                            />


                                            <span>

                                                {currentStatus.label}

                                            </span>

                                        </div>

                                    </li>

                                );

                            })}

                        </ul>


                        <p className={styles.monitoringNote}>

                            Not Monitored does not indicate
                            that a service is offline.
                            Its current availability is unknown.

                        </p>

                    </section>


                    {/* INCIDENT HISTORY */}

                    <section

                        className={styles.subsection}

                        aria-labelledby="incident-history-title"

                    >

                        <Reveal
                            className={styles.heading}
                            direction="fade"
                            duration={0.45}
                        >

                            <span className={styles.eyebrow}>
                                Service updates
                            </span>


                            <h2

                                id="incident-history-title"

                                className={styles.sectionTitle}

                            >

                                Incident History

                            </h2>


                            <span

                                className={styles.divider}

                                aria-hidden="true"

                            />

                        </Reveal>


                        {incidents.length > 0 ? (

                            <div className={styles.incidentList}>

                                {incidents.map(incident => (

                                    <article

                                        key={incident.id}

                                        className={styles.incidentCard}

                                    >

                                        <div className={styles.incidentHeader}>

                                            <h3 className={styles.serviceName}>

                                                {incident.title}

                                            </h3>


                                            <span className={styles.incidentState}>

                                                {incident.state}

                                            </span>

                                        </div>


                                        <time

                                            dateTime={incident.date}

                                            className={styles.incidentDate}

                                        >

                                            {incident.date}

                                        </time>


                                        <p className={styles.description}>

                                            {incident.description}

                                        </p>

                                    </article>

                                ))}

                            </div>

                        ) : (

                            <div className={styles.emptyState}>

                                <ClipboardList

                                    size={48}

                                    aria-hidden="true"

                                />


                                <h3 className={styles.emptyTitle}>

                                    No Published Incidents

                                </h3>


                                <p className={styles.description}>

                                    Incident reports will appear
                                    here when they become available.

                                </p>


                                <p className={styles.monitoringNote}>

                                    An empty incident history does
                                    not confirm uninterrupted
                                    service availability.

                                </p>

                            </div>

                        )}

                    </section>


                    {/* SUPPORT PANEL */}

                    <Reveal distance={16}>

                    <section

                        className={styles.supportPanel}

                        aria-labelledby="support-title"

                    >

                        <div

                            className={styles.supportIcon}

                            aria-hidden="true"

                        >

                            <Headphones size={36} />

                        </div>


                        <div className={styles.supportContent}>

                            <span className={styles.eyebrow}>

                                Get informed

                            </span>


                            <h2

                                id="support-title"

                                className={styles.supportTitle}

                            >

                                Need Assistance?

                            </h2>


                            <p className={styles.description}>

                                Explore the latest development
                                updates or visit our contact page
                                for more information.

                            </p>

                        </div>


                        <div className={styles.supportActions}>

                            <Button

                                to="/contact"

                                variant="primary"

                                size="md"

                                fullWidth

                            >

                                CONTACT US

                                <ArrowRight size={18} />

                            </Button>


                            <Button

                                to="/news"

                                variant="outline"

                                size="md"

                                fullWidth

                            >

                                LATEST NEWS

                                <ArrowRight size={18} />

                            </Button>

                        </div>

                    </section>

                    </Reveal>

                </div>

            </section>

        </>

    );

}
