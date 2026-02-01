import React from 'react';
import { Table, Badge, Text } from '@mantine/core';

function Leaderboard({ candidates }) {
  const rows = candidates.map((candidate) => (
    <Table.Tr key={candidate.id}>
      <Table.Td>
        <Badge 
          size="lg" 
          color={candidate.rank_position <= 3 ? 'blue' : 'gray'}
          variant={candidate.rank_position === 1 ? 'filled' : 'light'}
        >
          #{candidate.rank_position}
        </Badge>
      </Table.Td>
      <Table.Td>
        <Text fw={500}>{candidate.name}</Text>
        <Text size="sm" c="dimmed">{candidate.years_of_experience} years experience</Text>
      </Table.Td>
      <Table.Td>
        <Text fw={700} size="lg">{candidate.final_score}</Text>
      </Table.Td>
      <Table.Td>
        <Text size="sm">{candidate.crisis_management_score}</Text>
      </Table.Td>
      <Table.Td>
        <Text size="sm">{candidate.sustainability_score}</Text>
      </Table.Td>
      <Table.Td>
        <Text size="sm">{candidate.team_motivation_score}</Text>
      </Table.Td>
    </Table.Tr>
  ));

  return (
    <Table striped highlightOnHover>
      <Table.Thead>
        <Table.Tr>
          <Table.Th>Rank</Table.Th>
          <Table.Th>Candidate</Table.Th>
          <Table.Th>Final Score</Table.Th>
          <Table.Th>Crisis</Table.Th>
          <Table.Th>Sustainability</Table.Th>
          <Table.Th>Team</Table.Th>
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>{rows}</Table.Tbody>
    </Table>
  );
}

export default Leaderboard;
