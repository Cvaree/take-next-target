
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

        role: "Test Role",
        playstyle: 'Temporary playstyle information for layout testing.',

        description:
            'An early character concept featuring thunder-based abilities.',

        biography: 'Temporary character background for testing.',

        media: {
            portrait: '/assets/images/gameplay.png',
            hero: '/assets/champions/non-existing-image.webp',
            thumbnail: '/assets/images/gameplay.png'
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
                image: null,
                video: null,

                isPreview: true
            },


            {
                id: 'test-passive-01',
                type: 'passive',
                name: 'Test Passive Ability',

                description:
                    'Temporary entry for testing ability rendering.',

                cooldownSeconds: 0,
                durationSeconds: 5,
                rangeMeters: 10,

                icon: null,
                image: '/assets/images/gameplay.png',
                video: null,

                isPreview: true
            },
            {
                id: 'test-passive-02',
                type: 'invalid-type',
                name: 'Second Test Ability',

                description:
                    'Temporary entry for testing multiple abilities.',

                cooldownSeconds: null,
                durationSeconds: null,
                rangeMeters: null,

                icon: '/assets/champions/invalid-icon.webp',
                image: '/assets/images/gameplay.png',
                video: '/assets/champions/invalid-video.mp4',

                isPreview: true
            }

        ],

        isPreview: true
    },

    {
        id: 'witch',
        slug: 'witch',
        name: 'Witch',

        role: null,
        playstyle: null,

        description:
            'An early character concept featuring hypnosis-based abilities.',

        biography: null,

        media: {
            portrait: null,
            hero: null,
            thumbnail: null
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
                image: null,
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

        role: null,
        playstyle: null,

        description:
            'An early character concept featuring a movement-enhancing ability.',

        biography: null,

        media: {
            portrait: null,
            hero: null,
            thumbnail: null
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
                image: null,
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

        role: null,
        playstyle: null,

        description:
            'An early character concept featuring ability-disabling mechanics.',

        biography: null,

        media: {
            portrait: null,
            hero: null,
            thumbnail: null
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
                image: null,
                video: null,

                isPreview: true
            }
        ],

        isPreview: true
    }
];
