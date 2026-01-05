import { Container, Box, Skeleton, Grid } from '@mui/material';

export default function Loading() {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box mb={4}>
        <Skeleton variant="text" width={200} height={40} />
      </Box>
      
      <Grid container spacing={4}>
        <Grid size= {{xs: 12, md: 8}}>
          <Skeleton variant="rounded" height={400} />
        </Grid>
        <Grid size= {{xs: 12, md: 4}}>
          <Skeleton variant="rounded" height={300} sx={{ mb: 3 }} />
          <Skeleton variant="rounded" height={200} />
        </Grid>
      </Grid>
    </Container>
  );
}