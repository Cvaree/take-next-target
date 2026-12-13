
export const abilityTypes = [
    {
        id: 'passive',
        label: 'Passive'
    },
    {
        id: 'tactical',
        label: 'Tactical'
    },
    {
        id: 'ultimate',
        label: 'Ultimate'
    }
];

export const champions = [
    {
        id: 'electrical',
        slug: 'electrical',
        name: 'Electrical',
        theme: {
            accentRgb: '57 142 245'
        },

        role: null,
        playstyle: null,

        description:
            'A champion concept centered around thunder-based abilities and the disruption of nearby players.',

        biography: null,

        media: {
            portrait: '/assets/artwork/champions/electrical/electrical-portrait.png',
            hero: '/assets/artwork/champions/electrical/electrical-hero.png',
            thumbnail: '/assets/artwork/champions/electrical/electrical-thumbnail.png',
            imageType: 'concept'
        },

        abilities: [
            {
                id: 'electrical-ultimate',
                type: 'ultimate',
                name: null,

                description:
                    'Calls down thunder to stun nearby players.',

                cooldownSeconds: null,
                durationSeconds: null,
                rangeMeters: null,

                icon: null,
                image: '/assets/artwork/gameplay/electrical-ability-preview.png',
                imageType: 'concept',
                video: null,

                isPreview: true
            }
        ],

        isPreview: true
    },

    {
        id: 'witch',
        slug: 'witch',
        name: 'Witch',
        theme: {
            accentRgb: '164 59 197'
        },

        role: null,
        playstyle: null,

        description:
             'A champion concept built around hypnosis-based abilities that interfere with other players’ control.',

        biography: null,

        media: {
            portrait: '/assets/artwork/champions/witch/witch-portrait.png',
            hero: '/assets/artwork/champions/witch/witch-hero.png',
            thumbnail: '/assets/artwork/champions/witch/witch-thumbnail.png',
            imageType: 'concept'
        },

        abilities: [
            {
                id: 'witch-ultimate',
                type: 'ultimate',
                name: null,

                description:
                    'Hypnotizes nearby players, causing them to lose control of their characters.',

                cooldownSeconds: null,
                durationSeconds: null,
                rangeMeters: null,

                icon: null,
                image: '/assets/artwork/gameplay/witch-ability-preview.png',
                imageType: 'concept',
                video: null,

                isPreview: true
            }
        ],

        isPreview: true
    },

    {
        id: 'zoo',
        slug: 'zoo',
        name: 'Zoo',
        theme: {
            accentRgb: '82 157 145'
        },

        role: null,
        playstyle: null,

        description:
            'A mobility-focused champion concept featuring horse-assisted movement and increased movement speed.',

        biography: null,

        media: {
            portrait: '/assets/artwork/champions/zoo/zoo-portrait.png',
            hero: '/assets/artwork/champions/zoo/zoo-hero.png',
            thumbnail: '/assets/artwork/champions/zoo/zoo-thumbnail.png',
            imageType: 'concept'
        },

        abilities: [
            {
                id: 'zoo-movement',
                type: null,
                name: null,

                description:
                    'Summons a horse and gains increased movement speed.',

                cooldownSeconds: null,
                durationSeconds: null,
                rangeMeters: null,

                icon: null,
                image: '/assets/artwork/gameplay/zoo-ability-preview.png',
                imageType: 'concept',
                video: null,

                isPreview: true
            }
        ],

        isPreview: true
    },

    {
        id: 'scientist',
        slug: 'scientist',
        name: 'Scientist',
        theme: {
            accentRgb: '245 179 35'
        },

        role: null,
        playstyle: null,

        description:
            'A champion concept focused on disrupting nearby players by disabling their tactical and ultimate abilities.',

        biography: null,

        media: {
            portrait: '/assets/artwork/champions/scientist/scientist-portrait.png',
            hero: '/assets/artwork/champions/scientist/scientist-hero.png',
            thumbnail: '/assets/artwork/champions/scientist/scientist-thumbnail.png',
            imageType: 'concept'
        },

        abilities: [
            {
                id: 'scientist-ultimate',
                type: 'ultimate',
                name: null,

                description:
                    'Disables tactical and ultimate abilities of nearby players.',

                cooldownSeconds: null,
                durationSeconds: null,
                rangeMeters: null,

                icon: null,
                image: '/assets/artwork/gameplay/scientist-ability-preview.png',
                imageType: 'concept',
                video: null,

                isPreview: true
            }
        ],

        isPreview: true
    }
];
