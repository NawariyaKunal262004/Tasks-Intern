# Candidate Data Generator

This script generates realistic mock data for the Recycling Production Line Manager candidate ranking system.

## Why it's separate

Keeping the data generator separate makes sense because:
- Database seeding is a one-time setup task
- It doesn't need to be part of the main application
- Easy to regenerate data with different parameters
- Keeps the main codebase clean

## How to use

1. Install dependencies:
```bash
npm install
```

2. Run the generator:
```bash
npm start
```

This will create three JSON files:
- `candidates.json` - Basic candidate profiles
- `evaluations.json` - AI evaluation scores
- `rankings.json` - Final calculated rankings

## Data characteristics

- Generates 40 candidates
- Experience ranges from 1-15 years
- Each candidate has 2-5 relevant skills
- Evaluation scores are realistic (not perfect 100s)
- Rankings use weighted scoring: crisis 40%, sustainability 35%, team motivation 25%
