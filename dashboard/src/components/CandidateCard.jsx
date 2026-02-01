import React from 'react';
import { Card, Badge, Group, Text, Progress, Stack } from '@mantine/core';

function CandidateCard({ candidate }) {
  if (!candidate) return <Text>Loading...</Text>;

  const getScoreColor = (score) => {
    if (score >= 85) return 'green';
    if (score >= 70) return 'yellow';
    return 'red';
  };

  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder>
      <Stack gap="md">
        <div>
          <Text fw={700} size="lg">{candidate.name}</Text>
          <Text c="dimmed" size="sm">{candidate.years_of_experience} years experience</Text>
        </div>

        <div>
          <Text fw={500} mb="xs">Overall Score: {candidate.final_score}</Text>
          <Progress 
            value={candidate.final_score} 
            color={getScoreColor(candidate.final_score)}
            size="md"
          />
        </div>

        <div>
          <Text fw={500} size="sm" mb="xs">Evaluation Scores:</Text>
          <Group gap="xs">
            <Badge color="blue" variant="light">
              Crisis: {candidate.crisis_management_score}
            </Badge>
            <Badge color="green" variant="light">
              Sustainability: {candidate.sustainability_score}
            </Badge>
            <Badge color="orange" variant="light">
              Team: {candidate.team_motivation_score}
            </Badge>
          </Group>
        </div>

        <div>
          <Text fw={500} size="sm" mb="xs">Skills:</Text>
          <Group gap="xs">
            {candidate.skills.map((skill, index) => (
              <Badge key={index} variant="outline" size="sm">
                {skill}
              </Badge>
            ))}
          </Group>
        </div>
      </Stack>
    </Card>
  );
}

export default CandidateCard;
