const { faker } = require('@faker-js/faker');
const mysql = require('mysql2/promise');

// Realistic skills for a recycling production line manager
const RECYCLING_SKILLS = [
    'Waste Management', 'Production Planning', 'Quality Control', 'Team Leadership',
    'Safety Protocols', 'Environmental Compliance', 'Process Optimization', 'Inventory Management',
    'Equipment Maintenance', 'Data Analysis', 'Sustainability Initiatives', 'Cost Reduction',
    'Staff Training', 'Emergency Response', 'Recycling Technologies', 'Lean Manufacturing',
    'Supply Chain Coordination', 'Regulatory Reporting', 'Continuous Improvement', 'Risk Assessment'
];

// Generate random skills for a candidate (2-5 skills)
function generateSkills() {
    const skillCount = faker.number.int({ min: 2, max: 5 });
    const shuffled = [...RECYCLING_SKILLS].sort(() => 0.5 - Math.random());
    return JSON.stringify(shuffled.slice(0, skillCount));
}

// Generate a single candidate
function generateCandidate(id) {
    return {
        id: id,
        name: faker.person.fullName(),
        years_of_experience: faker.number.int({ min: 1, max: 15 }),
        skills: generateSkills()
    };
}

// Generate mock evaluation scores
function generateEvaluation(candidateId) {
    return {
        candidate_id: candidateId,
        crisis_management_score: faker.number.int({ min: 45, max: 98 }),
        sustainability_score: faker.number.int({ min: 50, max: 95 }),
        team_motivation_score: faker.number.int({ min: 40, max: 92 })
    };
}

// Calculate final score and ranking
function calculateRanking(evaluation) {
    // Weighted average: crisis 40%, sustainability 35%, team motivation 25%
    const finalScore = (
        evaluation.crisis_management_score * 0.4 +
        evaluation.sustainability_score * 0.35 +
        evaluation.team_motivation_score * 0.25
    ).toFixed(2);
    
    return {
        candidate_id: evaluation.candidate_id,
        final_score: parseFloat(finalScore),
        rank_position: 0 // Will be updated after sorting
    };
}

// Main function to generate all data
async function generateData() {
    console.log('Generating 40 candidates...');
    
    const candidates = [];
    const evaluations = [];
    
    // Generate candidates and their evaluations
    for (let i = 1; i <= 40; i++) {
        const candidate = generateCandidate(i);
        const evaluation = generateEvaluation(i);
        
        candidates.push(candidate);
        evaluations.push(evaluation);
    }
    
    // Calculate rankings
    const rankings = evaluations.map(evaluation => calculateRanking(evaluation));
    
    // Sort by final score and assign ranks
    rankings.sort((a, b) => b.final_score - a.final_score);
    rankings.forEach((ranking, index) => {
        ranking.rank_position = index + 1;
    });
    
    console.log(`Generated ${candidates.length} candidates with evaluations and rankings`);
    
    // Save to JSON files for easy import
    const fs = require('fs');
    
    fs.writeFileSync('candidates.json', JSON.stringify(candidates, null, 2));
    fs.writeFileSync('evaluations.json', JSON.stringify(evaluations, null, 2));
    fs.writeFileSync('rankings.json', JSON.stringify(rankings, null, 2));
    
    console.log('Data saved to JSON files');
    console.log('Top 5 candidates:');
    rankings.slice(0, 5).forEach((ranking, index) => {
        const candidate = candidates.find(c => c.id === ranking.candidate_id);
        console.log(`${index + 1}. ${candidate.name} - Score: ${ranking.final_score}`);
    });
}

// Run the generator
if (require.main === module) {
    generateData().catch(console.error);
}

module.exports = { generateCandidate, generateEvaluation, calculateRanking };
