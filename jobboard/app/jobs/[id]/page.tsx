'use server';

import { notFound } from 'next/navigation';
import {
  Container,
  Grid,
  Typography,
  Box,
  Paper,
  Chip,
  Button,
  Stack,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Breadcrumbs,
  Link as MuiLink,
} from '@mui/material';
import {
  LocationOn,
  Business,
  Schedule,
  AttachMoney,
  WorkOutline,
  ArrowBack,
  Share,
  BookmarkBorder,
  CheckCircle,
  Launch,
} from '@mui/icons-material';
import Link from 'next/link';
import { jobs } from '@/lib/data';

interface JobPageProps {
  params: Promise<{ id: string }>;
}


export default async function JobPage({ params }: JobPageProps) {
  const { id } = await params;
  const job = jobs.find(j => j.id === id);

  if (!job) {
    notFound();
  }

  const relatedJobs = jobs
    .filter(j => j.id !== job.id && (j.type === job.type || j.company === job.company))
    .slice(0, 3);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Breadcrumbs */}
      <Breadcrumbs sx={{ mb: 3 }}>
        <MuiLink component={Link} href="/" color="inherit">
          Home
        </MuiLink>
        <MuiLink component={Link} href="/jobs" color="inherit">
          Jobs
        </MuiLink>
        <Typography color="text.primary">{job.title}</Typography>
      </Breadcrumbs>

      <Grid container spacing={4}>
        {/* Main Job Content */}
        <Grid size= {{xs: 12, md: 8}}>
          <Paper sx={{ p: 4, borderRadius: 2, mb: 3 }}>
            {/* Job Header */}
            <Box mb={4}>
              <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
                <Box>
                  <Typography variant="h4" fontWeight={700} gutterBottom>
                    {job.title}
                  </Typography>
                  <Typography variant="h5" color="primary" gutterBottom>
                    {job.company}
                  </Typography>
                </Box>
                <Box display="flex" gap={1}>
                  <Button startIcon={<BookmarkBorder />} variant="outlined">
                    Save
                  </Button>
                  <Button startIcon={<Share />} variant="outlined">
                    Share
                  </Button>
                </Box>
              </Box>

              {/* Job Tags */}
              <Stack direction="row" spacing={1} mb={3} flexWrap="wrap">
                <Chip icon={<LocationOn />} label={job.location} />
                <Chip icon={<WorkOutline />} label={job.type} />
                <Chip icon={<AttachMoney />} label={job.salary} />
                <Chip icon={<Schedule />} label={`Posted ${job.postedDate.toLocaleDateString()}`} />
              </Stack>

              {/* Quick Apply */}
              <Button
                variant="contained"
                size="large"
                fullWidth
                sx={{ mb: 3, py: 1.5 }}
              >
                Quick Apply Now
              </Button>
            </Box>

            <Divider sx={{ my: 4 }} />

            {/* Job Description */}
            <Box mb={4}>
              <Typography variant="h5" fontWeight={600} gutterBottom>
                Job Description
              </Typography>
              <Typography paragraph>
                {job.description}
              </Typography>
              <Typography paragraph>
                We are looking for a talented professional to join our team. This is a fantastic opportunity to work on challenging projects and grow your career.
              </Typography>
            </Box>

            {/* Requirements */}
            <Box mb={4}>
              <Typography variant="h5" fontWeight={600} gutterBottom>
                Requirements
              </Typography>
              <List>
                {job.requirements.map((req, index) => (
                  <ListItem key={index}>
                    <ListItemIcon>
                      <CheckCircle color="primary" />
                    </ListItemIcon>
                    <ListItemText primary={req} />
                  </ListItem>
                ))}
              </List>
            </Box>

            {/* Benefits */}
            <Box mb={4}>
              <Typography variant="h5" fontWeight={600} gutterBottom>
                Benefits
              </Typography>
              <List>
                {[
                  'Health, dental, and vision insurance',
                  '401(k) matching',
                  'Flexible work hours',
                  'Remote work options',
                  'Professional development budget',
                  'Unlimited PTO',
                ].map((benefit, index) => (
                  <ListItem key={index}>
                    <ListItemIcon>
                      <CheckCircle color="success" />
                    </ListItemIcon>
                    <ListItemText primary={benefit} />
                  </ListItem>
                ))}
              </List>
            </Box>

            {/* Application CTA */}
            <Paper sx={{ p: 3, bgcolor: 'primary.light', color: 'white', borderRadius: 2 }}>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Ready to apply?
              </Typography>
              <Typography paragraph sx={{ opacity: 0.9 }}>
                Submit your application today. We review applications on a rolling basis.
              </Typography>
              <Stack direction="row" spacing={2}>
                <Button variant="contained" sx={{ bgcolor: 'white', color: 'primary.main' }}>
                  Apply Now
                </Button>
                <Button variant="outlined" sx={{ borderColor: 'white', color: 'white' }}>
                  Save for Later
                </Button>
              </Stack>
            </Paper>
          </Paper>
        </Grid>

            {/* Sidebar */}
        <Grid size= {{xs: 12, md: 4}}>
          {/* Company Info */}
          <Paper sx={{ p: 3, borderRadius: 2, mb: 3 }}>
            <Typography variant="h6" fontWeight={600} gutterBottom>
              About {job.company}
            </Typography>
            <Typography paragraph>
              {job.company} is a leading company in the tech industry, known for innovation and excellence.
            </Typography>
            <Button
              variant="outlined"
              fullWidth
              startIcon={<Launch />}
              component={Link}
              href={`/companies/${job.company.toLowerCase().replace(/\s+/g, '-')}`}
            >
              View Company Profile
            </Button>
          </Paper>

          {/* Job Details */}
          <Paper sx={{ p: 3, borderRadius: 2, mb: 3 }}>
            <Typography variant="h6" fontWeight={600} gutterBottom>
              Job Details
            </Typography>
            <Stack spacing={2}>
              <Box display="flex" justifyContent="space-between">
                <Typography color="text.secondary">Experience Level</Typography>
                <Typography fontWeight={600}>Mid to Senior</Typography>
              </Box>
              <Box display="flex" justifyContent="space-between">
                <Typography color="text.secondary">Work Schedule</Typography>
                <Typography fontWeight={600}>Full-time</Typography>
              </Box>
              <Box display="flex" justifyContent="space-between">
                <Typography color="text.secondary">Remote Policy</Typography>
                <Typography fontWeight={600}>Hybrid</Typography>
              </Box>
              <Box display="flex" justifyContent="space-between">
                <Typography color="text.secondary">Visa Sponsorship</Typography>
                <Typography fontWeight={600}>Available</Typography>
              </Box>
            </Stack>
          </Paper>

          {/* Related Jobs */}
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" fontWeight={600} gutterBottom>
              Related Jobs
            </Typography>
            <Stack spacing={2}>
              {relatedJobs.map(relatedJob => (
                <Paper key={relatedJob.id} sx={{ p: 2, borderRadius: 1 }} component={Link} href={`/jobs/${relatedJob.id}`}>
                  <Typography fontWeight={600}>{relatedJob.title}</Typography>
                  <Typography variant="body2" color="text.secondary">{relatedJob.company}</Typography>
                  <Chip label={relatedJob.type} size="small" sx={{ mt: 1 }} />
                </Paper>
              ))}
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}