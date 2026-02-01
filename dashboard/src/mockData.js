// Mock data for the dashboard - simulating what would come from the database
const mockCandidates = [
  {
    id: 1,
    name: "Sarah Johnson",
    years_of_experience: 12,
    skills: ["Waste Management", "Team Leadership", "Safety Protocols", "Process Optimization"],
    crisis_management_score: 92,
    sustainability_score: 88,
    team_motivation_score: 85,
    final_score: 88.8,
    rank_position: 1
  },
  {
    id: 2,
    name: "Michael Chen",
    years_of_experience: 8,
    skills: ["Production Planning", "Quality Control", "Environmental Compliance", "Data Analysis"],
    crisis_management_score: 85,
    sustainability_score: 91,
    team_motivation_score: 78,
    final_score: 85.1,
    rank_position: 2
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    years_of_experience: 10,
    skills: ["Team Leadership", "Safety Protocols", "Staff Training", "Continuous Improvement"],
    crisis_management_score: 88,
    sustainability_score: 82,
    team_motivation_score: 90,
    final_score: 86.4,
    rank_position: 3
  },
  {
    id: 4,
    name: "David Kim",
    years_of_experience: 6,
    skills: ["Equipment Maintenance", "Lean Manufacturing", "Cost Reduction", "Risk Assessment"],
    crisis_management_score: 79,
    sustainability_score: 85,
    team_motivation_score: 72,
    final_score: 79.25,
    rank_position: 4
  },
  {
    id: 5,
    name: "Lisa Thompson",
    years_of_experience: 15,
    skills: ["Sustainability Initiatives", "Regulatory Reporting", "Supply Chain Coordination", "Process Optimization"],
    crisis_management_score: 90,
    sustainability_score: 94,
    team_motivation_score: 82,
    final_score: 89.1,
    rank_position: 5
  },
  {
    id: 6,
    name: "James Wilson",
    years_of_experience: 4,
    skills: ["Quality Control", "Safety Protocols", "Inventory Management"],
    crisis_management_score: 72,
    sustainability_score: 68,
    team_motivation_score: 75,
    final_score: 71.65,
    rank_position: 6
  },
  {
    id: 7,
    name: "Maria Garcia",
    years_of_experience: 9,
    skills: ["Team Leadership", "Environmental Compliance", "Staff Training", "Emergency Response"],
    crisis_management_score: 86,
    sustainability_score: 83,
    team_motivation_score: 88,
    final_score: 85.55,
    rank_position: 7
  },
  {
    id: 8,
    name: "Robert Taylor",
    years_of_experience: 7,
    skills: ["Production Planning", "Equipment Maintenance", "Data Analysis", "Lean Manufacturing"],
    crisis_management_score: 80,
    sustainability_score: 76,
    team_motivation_score: 70,
    final_score: 75.8,
    rank_position: 8
  },
  {
    id: 9,
    name: "Jennifer Brown",
    years_of_experience: 11,
    skills: ["Waste Management", "Sustainability Initiatives", "Team Leadership", "Regulatory Reporting"],
    crisis_management_score: 87,
    sustainability_score: 89,
    team_motivation_score: 84,
    final_score: 86.85,
    rank_position: 9
  },
  {
    id: 10,
    name: "Thomas Anderson",
    years_of_experience: 5,
    skills: ["Safety Protocols", "Quality Control", "Process Optimization", "Risk Assessment"],
    crisis_management_score: 75,
    sustainability_score: 72,
    team_motivation_score: 68,
    final_score: 72.1,
    rank_position: 10
  }
];

// Generate more candidates to make it realistic
const generateMoreCandidates = () => {
  const names = [
    "Amanda White", "Christopher Lee", "Jessica Martinez", "Daniel Harris", 
    "Michelle Clark", "Brian Lewis", "Ashley Walker", "Kevin Hall",
    "Stephanie Allen", "Jason Young", "Nicole King", "Ryan Wright",
    "Rachel Scott", "Brandon Green", "Laura Baker", "Justin Adams",
    "Kimberly Nelson", "Matthew Carter", "Samantha Mitchell", "Joshua Perez"
  ];
  
  const skills = [
    "Waste Management", "Production Planning", "Quality Control", "Team Leadership",
    "Safety Protocols", "Environmental Compliance", "Process Optimization", "Inventory Management",
    "Equipment Maintenance", "Data Analysis", "Sustainability Initiatives", "Cost Reduction",
    "Staff Training", "Emergency Response", "Recycling Technologies", "Lean Manufacturing",
    "Supply Chain Coordination", "Regulatory Reporting", "Continuous Improvement", "Risk Assessment"
  ];
  
  const moreCandidates = names.map((name, index) => {
    const id = index + 11;
    const years_of_experience = Math.floor(Math.random() * 14) + 1;
    const skillCount = Math.floor(Math.random() * 4) + 2;
    const candidateSkills = [...skills].sort(() => 0.5 - Math.random()).slice(0, skillCount);
    
    const crisis_score = Math.floor(Math.random() * 40) + 50;
    const sustainability_score = Math.floor(Math.random() * 40) + 50;
    const team_score = Math.floor(Math.random() * 40) + 50;
    
    const final_score = (
      crisis_score * 0.4 + 
      sustainability_score * 0.35 + 
      team_score * 0.25
    ).toFixed(2);
    
    return {
      id,
      name,
      years_of_experience,
      skills: candidateSkills,
      crisis_management_score: crisis_score,
      sustainability_score: sustainability_score,
      team_motivation_score: team_score,
      final_score: parseFloat(final_score),
      rank_position: id
    };
  });
  
  return moreCandidates;
};

export const allCandidates = [...mockCandidates, ...generateMoreCandidates()]
  .sort((a, b) => b.final_score - a.final_score)
  .map((candidate, index) => ({
    ...candidate,
    rank_position: index + 1
  }));

export const topCandidates = allCandidates.slice(0, 10);
