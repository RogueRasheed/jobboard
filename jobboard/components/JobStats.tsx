import { Box, Typography, Chip, Stack } from '@mui/material';
import { Job } from '@/types/job';

interface JobStatsProps {
  jobs: Job[];
  filteredCount: number;
}

export default function JobStats({ jobs, filteredCount }: JobStatsProps) {
  const stats = {
    remote: jobs.filter(j => j.location === 'Remote').length,
    fullTime: jobs.filter(j => j.type === 'Full-time').length,
    nyc: jobs.filter(j => j.location.includes('New York')).length,
    highSalary: jobs.filter(j => {
      const salary = j.salary.match(/\$?([0-9,]+)/g)?.[0]?.replace(/[$,]/g, '');
      return salary && parseInt(salary) >= 100000;
    }).length,
  };

  return (
    <Box>
      <Typography variant="h6" color="text.secondary" gutterBottom>
        Browse through {filteredCount} job opportunities
      </Typography>
      
      <Stack direction="row" spacing={1} flexWrap="wrap">
        <Chip label={`${stats.remote} Remote Jobs`} variant="outlined" size="small" />
        <Chip label={`${stats.fullTime} Full-time`} variant="outlined" size="small" />
        <Chip label={`${stats.nyc} NYC Jobs`} variant="outlined" size="small" />
        <Chip label={`${stats.highSalary} $100k+ Jobs`} variant="outlined" size="small" />
      </Stack>
    </Box>
  );
}