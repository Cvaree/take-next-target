
export const gameStats = [

    {
        id: 'players',
        value: '16',
        label: 'Up to 16 Players'
    },

    {
        id: 'teams',
        value: '4',
        label: 'Competing Teams'
    },

    {
        id: 'winner',
        value: '1',
        label: 'Winning Team'
    }

];


export const gameplaySteps = [

    {
        id: 'team-up',
        number: '01',
        title: 'Team Up',
        description:
            'Work alongside your teammates while competing against three opposing teams.'
    },

    {
        id: 'pass-the-bomb',
        number: '02',
        title: 'Pass the Bomb',
        description:
            'Avoid carrying the bomb when the timer expires. Use movement, timing and abilities to stay in the match.'
    },

    {
        id: 'survive',
        number: '03',
        title: 'Survive',
        description:
            'Players holding the bomb at the end of a round are eliminated. The last surviving team wins the match.'
    }

];


export const gameMechanics = [

    {
        id: 'abilities',

        title: 'Abilities',

        category: 'Character Mechanics',

        image: '/assets/images/bombthrowing.png',

        alt: 'Early preview of the bomb-passing mechanic',

        description:
            'Characters feature passive, tactical and ultimate abilities that provide different ways to approach opponents, avoid the bomb and adapt to changing situations.',

        isPlaceholder: true
    },

    {
        id: 'online-madness',

        title: 'Online Madness',

        category: 'Multiplayer Experience',

        image: '/assets/images/cover.png',

        alt: 'Early environment concept artwork',

        description:
            'Compete in multiplayer matches with up to 16 players. Different characters, abilities and player decisions contribute to the unpredictable nature of each match.',

        isPlaceholder: true
    },

    {
        id: 'team-strategy',

        title: 'Team Strategy',

        category: 'Tactical Gameplay',

        image: '/assets/images/collaborativework.png',

        alt: 'Early development preview of the game environment',

        description:
            'Coordinate your movements, make decisions under pressure and use the surrounding environment to help your team survive the competition.',

        isPlaceholder: true
    }

];


export const powerUps = [

    {
        id: 'speed',

        title: 'Speed Boost',

        category: 'Mobility',

        description:
            'Gain increased movement speed to improve your mobility during the match.',

        tacticalUse:
            'Create distance from opponents or close the gap when approaching another player.'
    },

    {
        id: 'cooldown',

        title: 'Cooldown Reduction',

        category: 'Ability Management',

        description:
            'Reduce ability cooldowns and gain more opportunities to use your character abilities.',

        tacticalUse:
            'Adapt your ability usage to the changing situation on the battleground.'
    },

    {
        id: 'teleportation',

        title: 'Teleportation',

        category: 'Positioning',

        description:
            'Change your position through the teleportation power-up.',

        tacticalUse:
            'Reposition yourself when your current location puts you at a disadvantage.'
    }

];
