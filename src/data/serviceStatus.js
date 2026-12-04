
export const statusTypes = {

    operational: {
        label: 'Operational',
        color: '#22c55e'
    },

    degraded: {
        label: 'Degraded Performance',
        color: '#f59e0b'
    },

    outage: {
        label: 'Service Outage',
        color: '#ef4444'
    },

    maintenance: {
        label: 'Under Maintenance',
        color: '#60a5fa'
    },

    unmonitored: {
        label: 'Not Monitored',
        color: '#9ca3af'
    }

};


export const services = [

    {
        id: 'website',

        name: 'Game Website',

        description:
            'Availability of the official Take Next Target website.',

        status: 'unmonitored'
    },

    {
        id: 'game-servers',

        name: 'Game Servers',

        description:
            'Availability of the online multiplayer infrastructure.',

        status: 'unmonitored'
    },

    {
        id: 'matchmaking',

        name: 'Matchmaking',

        description:
            'Player matchmaking and multiplayer session services.',

        status: 'unmonitored'
    },

    {
        id: 'online-services',

        name: 'Online Services',

        description:
            'Supporting systems for the online game experience.',

        status: 'unmonitored'
    }

];



export const incidents = [

    {
        id: 'test-incident-01',

        title: 'Test – Matchmaking Issue',

        date: '2026-12-04',

        state: 'Resolved',

        description:
            'This is a temporary test incident used to verify the incident history component.'
    }

];

