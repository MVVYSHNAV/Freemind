/**
 * Interest Adapter
 * 
 * Maps student interests to programming concepts and provides
 * interest-specific examples and context.
 */

import type { Interest } from '@/types';

const INTERESTS: Interest[] = [
    {
        id: 'games',
        name: 'Games',
        emoji: '🎮',
        description: 'Build games and interactive experiences',
    },
    {
        id: 'music',
        name: 'Music',
        emoji: '🎵',
        description: 'Create music apps and audio tools',
    },
    {
        id: 'art',
        name: 'Art',
        emoji: '🎨',
        description: 'Generate art and visual effects',
    },
    {
        id: 'science',
        name: 'Science',
        emoji: '🔬',
        description: 'Simulate experiments and analyze data',
    },
    {
        id: 'sports',
        name: 'Sports',
        emoji: '⚽',
        description: 'Track stats and analyze performance',
    },
    {
        id: 'cooking',
        name: 'Cooking',
        emoji: '🍳',
        description: 'Build recipe apps and meal planners',
    },
];

/**
 * Get all available interests
 */
export function getAvailableInterests(): Interest[] {
    return INTERESTS;
}

/**
 * Get interest by ID
 */
export function getInterestById(id: string): Interest | undefined {
    return INTERESTS.find(interest => interest.id === id);
}

/**
 * Get interest-specific example for a concept
 */
export function getInterestExample(
    interestId: string,
    concept: string
): string {
    const examples: Record<string, Record<string, string>> = {
        games: {
            variable: 'let playerScore = 0; // Track player points',
            function: 'function movePlayer(direction) { /* Move character */ }',
            loop: 'for (let i = 0; i < enemies.length; i++) { /* Check each enemy */ }',
            condition: 'if (playerHealth <= 0) { gameOver(); }',
        },
        music: {
            variable: 'let currentBeat = 1; // Track music position',
            function: 'function playNote(frequency) { /* Play sound */ }',
            loop: 'for (let note of melody) { playNote(note); }',
            condition: 'if (volume > 100) { volume = 100; }',
        },
        art: {
            variable: 'let brushSize = 5; // Brush thickness',
            function: 'function drawCircle(x, y, radius) { /* Draw */ }',
            loop: 'for (let x = 0; x < canvas.width; x++) { /* Draw pixels */ }',
            condition: 'if (color === "red") { applyRedFilter(); }',
        },
        science: {
            variable: 'let temperature = 25; // Celsius',
            function: 'function calculateVelocity(distance, time) { return distance / time; }',
            loop: 'for (let trial = 1; trial <= 10; trial++) { runExperiment(); }',
            condition: 'if (pH < 7) { console.log("Acidic"); }',
        },
        sports: {
            variable: 'let goalsScored = 0; // Track goals',
            function: 'function calculateAverage(scores) { /* Calculate */ }',
            loop: 'for (let player of team) { console.log(player.stats); }',
            condition: 'if (score > highScore) { highScore = score; }',
        },
        cooking: {
            variable: 'let ovenTemp = 350; // Fahrenheit',
            function: 'function convertToMetric(cups) { return cups * 236.588; }',
            loop: 'for (let ingredient of recipe) { addToBowl(ingredient); }',
            condition: 'if (timer === 0) { alert("Done!"); }',
        },
    };

    return examples[interestId]?.[concept] || examples.games[concept] || '';
}

/**
 * Get real-world application for an interest
 */
export function getRealWorldApplication(
    interestId: string,
    concept: string
): string[] {
    const applications: Record<string, Record<string, string[]>> = {
        games: {
            variable: [
                'Store player health, score, and inventory',
                'Track enemy positions and states',
                'Remember game settings and preferences',
            ],
            function: [
                'Handle player movement and actions',
                'Calculate damage and collisions',
                'Manage game state transitions',
            ],
        },
        music: {
            variable: [
                'Store tempo, volume, and pitch',
                'Track playback position',
                'Remember user playlists',
            ],
            function: [
                'Generate sound waves',
                'Apply audio effects',
                'Mix multiple tracks',
            ],
        },
        // Add more as needed
    };

    return applications[interestId]?.[concept] || [
        'Used in many real-world applications',
        'Essential programming concept',
        'Foundation for complex programs',
    ];
}

/**
 * Get interest emoji (for backward compatibility)
 */
export function getInterestEmoji(interestId: string): string {
    const interest = getInterestById(interestId);
    return interest?.emoji || '📚';
}

/**
 * Get adapted example (for backward compatibility)
 */
export function getAdaptedExample(concept: string, interestId: string): string {
    return getInterestExample(interestId, concept);
}

export default {
    getAvailableInterests,
    getInterestById,
    getInterestExample,
    getRealWorldApplication,
    getInterestEmoji,
    getAdaptedExample,
};
