# Candidate Ranking System - Recycling Production Line Manager

A simple system to rank candidates for a Recycling Production Line Manager position using database design, AI evaluation prompts, and a dashboard.

## What this does

- Stores candidate profiles with experience and skills
- Evaluates candidates on three key areas: crisis management, sustainability knowledge, and team motivation
- Calculates weighted rankings to find the best candidates
- Shows results in a clean dashboard

## Folder structure

```
├── database/          # MySQL schema and database design
├── data-generator/    # Node.js script to create mock candidate data
├── ai-prompts/        # HR-style prompts for candidate evaluation
├── dashboard/         # React dashboard to view rankings
├── screenshots/       # (empty - for project documentation)
└── README.md          # This file
```

## Key design decisions

**Database**: Simple MySQL with three tables - candidates, evaluations, and rankings. Used JSON for skills because it's flexible and easy to work with.

**Data generation**: Separate Node.js script using Faker.js. Kept it standalone because database seeding is a one-time task.

**AI prompts**: Written like real HR evaluation forms. Each focuses on practical scenarios a recycling manager would face. Returns simple 0-100 scores.

**Dashboard**: React with Mantine UI for quick development. No backend - uses mock data. Shows top 10 candidates, detailed profile for #1, and skill distribution.

**Scoring**: Weighted formula - crisis management (40%), sustainability (35%), team motivation (25%). Crisis management gets more weight because production line problems need fast decisions.

## How to use

1. **Database**: Import `database/schema.sql` into MySQL
2. **Data**: Run `npm install && npm start` in `data-generator/` to create mock data
3. **Dashboard**: Run `npm install && npm run dev` in `dashboard/` to view the interface

## Technical notes

- No authentication or deployment setup (not required for the assignment)
- Code is intentionally simple and practical
- Uses basic patterns instead of complex abstractions
- Mock AI responses are acceptable for this demo