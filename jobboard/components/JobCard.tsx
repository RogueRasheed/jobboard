'use client'
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Stack,
  Button,
} from '@mui/material';
import {
  LocationOn,
  Business,
  AccessTime,
  TrendingUp,
} from '@mui/icons-material';
import { Job } from '@/types/job';
import Link from 'next/link';

interface JobCardProps {
  job: Job;
}

export default function JobCard({ job }: JobCardProps) {
  return (
    <Card sx={{ height: '100%', borderRadius: 2, '&:hover': { boxShadow: 6 } }}>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
          <Box>
            <Typography variant="h6" fontWeight={600} gutterBottom>
              {job.title}
            </Typography>
            <Stack direction="row" spacing={1} alignItems="center" mb={1}>
              <Business fontSize="small" color="action" />
              <Typography variant="body2" color="text.secondary">
                {job.company}
              </Typography>
            </Stack>
            <Stack direction="row" spacing={1} alignItems="center">
              <LocationOn fontSize="small" color="action" />
              <Typography variant="body2" color="text.secondary">
                {job.location}
              </Typography>
            </Stack>
          </Box>
          <Chip
            label={job.type}
            size="small"
            color="primary"
            variant="outlined"
          />
        </Box>

        <Typography variant="body2" color="text.secondary" paragraph sx={{ mb: 2 }}>
          {job.description.length > 120
            ? `${job.description.substring(0, 120)}...`
            : job.description}
        </Typography>

        <Stack direction="row" spacing={1} flexWrap="wrap" mb={2}>
          {job.requirements.slice(0, 3).map((skill, index) => (
            <Chip
              key={index}
              label={skill}
              size="small"
              sx={{ bgcolor: 'grey.100', mb: 0.5 }}
            />
          ))}
          {job.requirements.length > 3 && (
            <Chip label={`+${job.requirements.length - 3}`} size="small" />
          )}
        </Stack>

        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Stack direction="row" spacing={1} alignItems="center">
            <AccessTime fontSize="small" color="action" />
            <Typography variant="caption" color="text.secondary">
              Posted {job.postedDate.toLocaleDateString()}
            </Typography>
          </Stack>
          <Typography variant="h6" fontWeight={600} color="primary">
            {job.salary}
          </Typography>
        </Box>

        <Box mt={3}>
          <Button
            component={Link}
            href={`/jobs/${job.id}`}
            variant="contained"
            fullWidth
            startIcon={<TrendingUp />}
            sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 600 }}
          >
            View Details
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}