import { Container, Box, Typography, Button } from '@mui/material';
import { Search, Home } from '@mui/icons-material';
import Link from 'next/link';

export default function NotFound() {
  return (
    <Container maxWidth="sm" sx={{ py: 8, textAlign: 'center' }}>
      <Typography variant="h1" fontSize={120} fontWeight={700} color="primary">
        404
      </Typography>
      <Typography variant="h4" gutterBottom>
        Job Not Found
      </Typography>
      <Typography color="text.secondary" paragraph>
        The job you are looking for does not exist or has been removed.
      </Typography>
      
      <Box display="flex" gap={2} justifyContent="center" mt={4}>
        <Button
          variant="contained"
          component={Link}
          href="/jobs"
          startIcon={<Search />}
        >
          Browse Jobs
        </Button>
        <Button
          variant="outlined"
          component={Link}
          href="/"
          startIcon={<Home />}
        >
          Go Home
        </Button>
      </Box>
    </Container>
  );
}