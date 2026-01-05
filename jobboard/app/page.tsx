'use client';

import {
  Container,
  Typography,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Stack,
  Divider,
  InputAdornment,
  TextField,
  Paper,
} from '@mui/material';
import  Grid  from '@mui/material/Grid';
import {
  Search,
  LocationOn,
  WorkOutline,
  TrendingUp,
  AccessTime,
  MonetizationOn,
} from '@mui/icons-material';
import JobCard from '@/components/JobCard';
import CategoryCard from '@/components/CategoryCard';
import { jobs, categories, featuredCompanies } from '@/lib/data';

export default function HomePage() {
  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh' }}>
      {/* Hero Section */}
      <Paper
        sx={{
          background: 'linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)',
          color: 'white',
          borderRadius: 0,
          py: { xs: 6, md: 10 },
          mb: 6,
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', maxWidth: 800, mx: 'auto' }}>
            <Typography variant="h2" fontWeight={700} gutterBottom>
              Find Your Dream Job
            </Typography>
            <Typography variant="h5" fontWeight={400} paragraph sx={{ opacity: 0.9, mb: 4 }}>
              Discover thousands of job opportunities from top companies worldwide
            </Typography>

            {/* Search Bar */}
            <Paper
              component="form"
              sx={{
                p: 1,
                display: 'flex',
                alignItems: 'center',
                maxWidth: 800,
                mx: 'auto',
                borderRadius: 2,
                bgcolor: 'white',
              }}
            >
              <TextField
                fullWidth
                placeholder="Job title, keywords, or company"
                variant="standard"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <WorkOutline color="action" />
                    </InputAdornment>
                  ),
                  disableUnderline: true,
                }}
                sx={{ ml: 2 }}
              />
              <Divider orientation="vertical" flexItem sx={{ mx: 2 }} />
              <TextField
                fullWidth
                placeholder="City, state, or remote"
                variant="standard"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LocationOn color="action" />
                    </InputAdornment>
                  ),
                  disableUnderline: true,
                }}
              />
              <Button
                variant="contained"
                size="large"
                startIcon={<Search />}
                sx={{
                  ml: 2,
                  px: 4,
                  py: 1.5,
                  borderRadius: 2,
                  textTransform: 'none',
                  fontWeight: 600,
                }}
              >
                Search Jobs
              </Button>
            </Paper>

            {/* Quick Filters */}
            <Stack direction="row" spacing={1} justifyContent="center" mt={3} flexWrap="wrap">
              <Chip label="Remote" clickable sx={{ bgcolor: 'white', color: 'primary.main' }} />
              <Chip label="Full-time" clickable sx={{ bgcolor: 'white', color: 'primary.main' }} />
              <Chip label="Entry Level" clickable sx={{ bgcolor: 'white', color: 'primary.main' }} />
              <Chip label="Tech" clickable sx={{ bgcolor: 'white', color: 'primary.main' }} />
              <Chip label="Finance" clickable sx={{ bgcolor: 'white', color: 'primary.main' }} />
            </Stack>
          </Box>
        </Container>
      </Paper>

      <Container maxWidth="lg">
        {/* Featured Jobs Section */}
        <Box mb={8}>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
            <Typography variant="h4" fontWeight={600}>
              Featured Jobs
            </Typography>
            <Button
              variant="outlined"
              endIcon={<TrendingUp />}
              sx={{ textTransform: 'none', borderRadius: 2 }}
            >
              View All Jobs
            </Button>
          </Box>

          <Grid container spacing={3}>
            {jobs.slice(0, 6).map((job) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={job.id}>
                <JobCard job={job} />
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Job Categories */}
        <Box mb={8}>
          <Typography variant="h4" fontWeight={600} mb={4}>
            Browse by Category
          </Typography>
          <Grid container spacing={3}>
            {categories.map((category) => (
              <Grid size={{ xs: 6, sm: 4, md: 3 }} key={category.id}>
                <CategoryCard category={category} />
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Stats & Info Cards */}
        <Grid container spacing={3} mb={8}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Card sx={{ height: '100%', borderRadius: 2 }}>
              <CardContent sx={{ textAlign: 'center', py: 4 }}>
                <AccessTime sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                <Typography variant="h5" fontWeight={600} gutterBottom>
                  Quick Apply
                </Typography>
                <Typography color="text.secondary">
                  Apply to multiple jobs with one click using your profile
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <Card sx={{ height: '100%', borderRadius: 2 }}>
              <CardContent sx={{ textAlign: 'center', py: 4 }}>
                <MonetizationOn sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                <Typography variant="h5" fontWeight={600} gutterBottom>
                  Salary Insights
                </Typography>
                <Typography color="text.secondary">
                  See salary ranges and compare with industry standards
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <Card sx={{ height: '100%', borderRadius: 2 }}>
              <CardContent sx={{ textAlign: 'center', py: 4 }}>
                <WorkOutline sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                <Typography variant="h5" fontWeight={600} gutterBottom>
                  Remote Opportunities
                </Typography>
                <Typography color="text.secondary">
                  Find remote and hybrid positions from companies worldwide
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Featured Companies */}
        <Box mb={8}>
          <Typography variant="h4" fontWeight={600} mb={4}>
            Featured Companies
          </Typography>
          <Grid container spacing={3}>
            {featuredCompanies.map((company) => (
              <Grid size={{ xs: 6, sm: 4, md: 3 }} key={company.id}>
                <Card sx={{ textAlign: 'center', p: 3, borderRadius: 2 }}>
                  <Box
                    sx={{
                      width: 80,
                      height: 80,
                      bgcolor: 'grey.100',
                      borderRadius: 2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mx: 'auto',
                      mb: 2,
                    }}
                  >
                    <Typography variant="h6" fontWeight={700} color="primary">
                      {company.name.charAt(0)}
                    </Typography>
                  </Box>
                  <Typography variant="h6" fontWeight={600} gutterBottom>
                    {company.name}
                  </Typography>
                  <Typography color="text.secondary" variant="body2" gutterBottom>
                    {company.jobCount} open positions
                  </Typography>
                  <Chip
                    label={company.industry}
                    size="small"
                    sx={{ bgcolor: 'primary.light', color: 'white' }}
                  />
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* CTA Section */}
        <Paper
          sx={{
            bgcolor: 'primary.light',
            color: 'white',
            borderRadius: 3,
            p: 6,
            textAlign: 'center',
            mb: 8,
          }}
        >
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Ready to find your next opportunity?
          </Typography>
          <Typography variant="h6" paragraph sx={{ opacity: 0.9, mb: 4 }}>
            Join thousands of professionals who found their dream jobs through JobBoard
          </Typography>
          <Stack direction="row" spacing={2} justifyContent="center">
            <Button
              variant="contained"
              size="large"
              sx={{
                bgcolor: 'white',
                color: 'primary.main',
                px: 4,
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 600,
                '&:hover': {
                  bgcolor: 'grey.100',
                },
              }}
            >
              Browse All Jobs
            </Button>
            <Button
              variant="outlined"
              size="large"
              sx={{
                borderColor: 'white',
                color: 'white',
                px: 4,
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 600,
                '&:hover': {
                  borderColor: 'white',
                  bgcolor: 'rgba(255,255,255,0.1)',
                },
              }}
            >
              Post a Job
            </Button>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}