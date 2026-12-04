
export const developmentAreas = [
    {
        id: 'gameplay',
        title: 'Gameplay Systems',
        description:
            'Gameplay mechanics, character abilities, movement and the core competitive experience.'
    },
    {
        id: 'world-design',
        title: 'World & Visual Design',
        description:
            'Environments, character visuals, animations and the overall visual identity of the game.'
    },
    {
        id: 'multiplayer',
        title: 'Multiplayer Experience',
        description:
            'Online gameplay, player interaction, teamwork and multiplayer systems.'
    },
    {
        id: 'testing',
        title: 'Testing & Feedback',
        description:
            'Gameplay evaluation, balance adjustments, quality assurance and feedback.'
    }
];

export const roadmapStatuses = {
    'in-development': {
        label: 'In Development',
        color: '#f5a623'
    },
    'not-announced': {
        label: 'Not Announced',
        color: '#9ca3af'
    },
    completed: {
        label: 'Completed',
        color: '#22c55e'
    },
    unknown: {
        label: 'Status Unconfirmed',
        color: '#9ca3af'
    }
};

export const developmentRoadmap = [
    {
        id: 'development',
        title: 'Game Development',
        status: 'completed',
        description:
            'Building and refining the core multiplayer experience, gameplay mechanics and visual identity.'
    },
    {
        id: 'testing',
        title: 'Testing Milestones',
        status: '	in-development',
        description:
            'Details about future testing milestones and participation opportunities will be shared when officially announced.'
    },
    {
        id: 'release',
        title: 'Release Milestones',
        status: 'not-announced',
        description:
            'Official release information and related milestones will be published when confirmed by the development team.'
    }
];
