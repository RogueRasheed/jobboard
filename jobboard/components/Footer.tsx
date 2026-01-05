'use client'
import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  IconButton,
  Stack,
} from '@mui/material';
import {
  Facebook,
  Twitter,
  LinkedIn,
  Instagram,
  Email,
  Phone,
  LocationOn,
} from '@mui/icons-material';

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: 'primary.dark',
        color: 'white',
        py: 6,
        mt: 'auto',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Company Info */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography variant="h5" fontWeight={700} gutterBottom>
              JobBoard
            </Typography>
            <Typography variant="body2" sx={{ mb: 3, opacity: 0.9 }}>
              Connecting talented professionals with amazing opportunities worldwide.
            </Typography>
            <Stack direction="row" spacing={1}>
              <IconButton sx={{ color: 'white' }}>
                <Facebook />
              </IconButton>
              <IconButton sx={{ color: 'white' }}>
                <Twitter />
              </IconButton>
              <IconButton sx={{ color: 'white' }}>
                <LinkedIn />
              </IconButton>
              <IconButton sx={{ color: 'white' }}>
                <Instagram />
              </IconButton>
            </Stack>
          </Grid>

          {/* Quick Links */}
          <Grid size={{ xs: 6, md: 2 }}>
            <Typography variant="h6" fontWeight={600} gutterBottom>
              For Job Seekers
            </Typography>
            <Stack spacing={1}>
              <Link href="/jobs" color="inherit" underline="hover">
                Browse Jobs
              </Link>
              <Link href="/career-advice" color="inherit" underline="hover">
                Career Advice
              </Link>
              <Link href="/resume-builder" color="inherit" underline="hover">
                Resume Builder
              </Link>
              <Link href="/salary-guide" color="inherit" underline="hover">
                Salary Guide
              </Link>
            </Stack>
          </Grid>

          {/* Employers */}
          <Grid size={{ xs: 6, md: 2 }}>
            <Typography variant="h6" fontWeight={600} gutterBottom>
              For Employers
            </Typography>
            <Stack spacing={1}>
              <Link href="/post-job" color="inherit" underline="hover">
                Post a Job
              </Link>
              <Link href="/pricing" color="inherit" underline="hover">
                Pricing
              </Link>
              <Link href="/employer-dashboard" color="inherit" underline="hover">
                Employer Dashboard
              </Link>
              <Link href="/recruitment-solutions" color="inherit" underline="hover">
                Recruitment Solutions
              </Link>
            </Stack>
          </Grid>

          {/* Contact Info */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography variant="h6" fontWeight={600} gutterBottom>
              Contact Us
            </Typography>
            <Stack spacing={2}>
              <Box display="flex" alignItems="center">
                <LocationOn sx={{ mr: 1 }} />
                <Typography variant="body2">
                  123 Career Street, Tech City, TC 10001
                </Typography>
              </Box>
              <Box display="flex" alignItems="center">
                <Phone sx={{ mr: 1 }} />
                <Typography variant="body2">
                  (555) 123-4567
                </Typography>
              </Box>
              <Box display="flex" alignItems="center">
                <Email sx={{ mr: 1 }} />
                <Typography variant="body2">
                  contact@jobboard.com
                </Typography>
              </Box>
            </Stack>
          </Grid>
        </Grid>

        <Box sx={{ borderTop: '1px solid rgba(255,255,255,0.1)', mt: 4, pt: 4 }}>
          <Grid container justifyContent="space-between" alignItems="center">
            <Grid >
              <Typography variant="body2">
                © {new Date().getFullYear()} JobBoard. All rights reserved.
              </Typography>
            </Grid>
            <Grid >
              <Stack direction="row" spacing={3}>
                <Link href="/privacy" color="inherit" underline="hover" variant="body2">
                  Privacy Policy
                </Link>
                <Link href="/terms" color="inherit" underline="hover" variant="body2">
                  Terms of Service
                </Link>
                <Link href="/cookies" color="inherit" underline="hover" variant="body2">
                  Cookie Policy
                </Link>
              </Stack>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}