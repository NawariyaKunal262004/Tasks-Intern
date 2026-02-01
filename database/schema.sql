-- Database schema for Recycling Production Line Manager candidate ranking system
-- Simple and practical design focused on the core evaluation needs

CREATE DATABASE IF NOT EXISTS recycling_candidates;
USE recycling_candidates;

-- Candidates table stores basic profile information
-- Using JSON for skills since it's flexible and easy to query in modern MySQL
CREATE TABLE candidates (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    years_of_experience INT NOT NULL CHECK (years_of_experience >= 0),
    skills JSON NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Evaluations table stores AI-generated scores for each candidate
-- One-to-one relationship with candidates for simplicity
CREATE TABLE evaluations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    candidate_id INT NOT NULL UNIQUE,
    crisis_management_score INT NOT NULL CHECK (crisis_management_score BETWEEN 0 AND 100),
    sustainability_score INT NOT NULL CHECK (sustainability_score BETWEEN 0 AND 100),
    team_motivation_score INT NOT NULL CHECK (team_motivation_score BETWEEN 0 AND 100),
    evaluated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (candidate_id) REFERENCES candidates(id) ON DELETE CASCADE
);

-- Rankings table stores the final calculated rankings
-- Simple approach: weighted average of the three evaluation scores
CREATE TABLE rankings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    candidate_id INT NOT NULL UNIQUE,
    final_score DECIMAL(5,2) NOT NULL CHECK (final_score BETWEEN 0 AND 100),
    rank_position INT NOT NULL,
    ranked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (candidate_id) REFERENCES candidates(id) ON DELETE CASCADE
);

-- Index for faster ranking queries
CREATE INDEX idx_rankings_position ON rankings(rank_position);
CREATE INDEX idx_evaluations_candidate ON evaluations(candidate_id);

-- Simple view to get all candidate data with rankings
-- This makes dashboard queries much cleaner
CREATE VIEW candidate_rankings AS
SELECT 
    c.id,
    c.name,
    c.years_of_experience,
    c.skills,
    e.crisis_management_score,
    e.sustainability_score,
    e.team_motivation_score,
    r.final_score,
    r.rank_position
FROM candidates c
LEFT JOIN evaluations e ON c.id = e.candidate_id
LEFT JOIN rankings r ON c.id = r.candidate_id
ORDER BY r.rank_position;
