import React from 'react';
import { Container, Title, Grid, Paper, Text } from '@mantine/core';
import Leaderboard from './components/Leaderboard';
import CandidateCard from './components/CandidateCard';
import SkillHeatmap from './components/SkillHeatmap';
import { topCandidates } from './mockData';

function App() {
  return (
    <Container size="xl" py="md">
      <Title order={1} mb="lg">
        Recycling Production Line Manager - Candidate Rankings
      </Title>
      
      <Grid>
        <Grid.Col span={8}>
          <Paper shadow="xs" p="md" withBorder>
            <Title order={2} mb="md">
              Top 10 Candidates
            </Title>
            <Leaderboard candidates={topCandidates} />
          </Paper>
        </Grid.Col>
        
        <Grid.Col span={4}>
          <Paper shadow="xs" p="md" withBorder mb="md">
            <Title order={3} mb="md">
              #1 Candidate
            </Title>
            <CandidateCard candidate={topCandidates[0]} />
          </Paper>
          
          <Paper shadow="xs" p="md" withBorder>
            <Title order={3} mb="md">
              Skills Distribution
            </Title>
            <SkillHeatmap candidates={topCandidates} />
          </Paper>
        </Grid.Col>
      </Grid>
      
      <Text size="sm" color="dimmed" mt="lg">
        Rankings calculated using weighted scores: Crisis Management (40%), Sustainability (35%), Team Motivation (25%)
      </Text>
    </Container>
  );
}

export default App;
