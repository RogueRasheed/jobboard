'use client';

import { useState, useMemo } from 'react';
import {
  Container,
  Grid,
  Typography,
  Box,
  Paper,
  Pagination,
  Button,
} from '@mui/material';
import { Search, ClearAll } from '@mui/icons-material';
import SearchBar from '@/components/SearchBar';
import FiltersSidebar from '@/components/FiltersSideBar';
import SortSelect from '@/components/SortSelect';
import JobStats from '@/components/JobStats';
import JobCard from '@/components/JobCard';
import { jobs } from '@/lib/data';

export default function JobsPage() {
  // State
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    jobType: 'All',
    location: 'All',
    experience: 'All',
    salaryRange: [0, 200000] as [number, number],
  });
  const [sortBy, setSortBy] = useState('recent');
  const [page, setPage] = useState(1);
  const jobsPerPage = 9;

  // Filter and sort jobs
  const { sortedJobs } = useMemo(() => {
    // Filter
    const filtered = jobs.filter((job) => {
      const matchesSearch = searchQuery === '' ||
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesJobType = filters.jobType === 'All' || job.type === filters.jobType;
      
      const matchesLocation = filters.location === 'All' || 
        (filters.location === 'Remote' ? job.location === 'Remote' : job.location.includes(filters.location));
      
      return matchesSearch && matchesJobType && matchesLocation;
    });

    // Sort
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'salary-high':
          return extractSalary(b.salary) - extractSalary(a.salary);
        case 'salary-low':
          return extractSalary(a.salary) - extractSalary(b.salary);
        case 'recent':
          return new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime();
        default:
          return 0;
      }
    });

    return { filteredJobs: filtered, sortedJobs: sorted };
  }, [ searchQuery, filters, sortBy]);

  // Helper function
  function extractSalary(salaryStr: string): number {
    const numbers = salaryStr.match(/\$?([0-9,]+)/g);
    if (numbers && numbers.length > 0) {
      const firstNumber = parseInt(numbers[0].replace(/[$,]/g, ''));
      return firstNumber || 0;
    }
    return 0;
  }

  // Pagination
  const totalPages = Math.ceil(sortedJobs.length / jobsPerPage);
  const startIndex = (page - 1) * jobsPerPage;
  const displayedJobs = sortedJobs.slice(startIndex, startIndex + jobsPerPage);

  // Handlers
  const handlePageChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClearAll = () => {
    setSearchQuery('');
    setFilters({
      jobType: 'All',
      location: 'All',
      experience: 'All',
      salaryRange: [0, 200000],
    });
    setSortBy('recent');
    setPage(1);
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header */}
      <Box mb={4}>
        <Typography variant="h3" fontWeight={700} gutterBottom>
          Find Your Dream Job
        </Typography>
        <JobStats jobs={jobs} filteredCount={sortedJobs.length} />
      </Box>

      {/* Search Bar */}
      <Box mb={3}>
        <SearchBar
          onSearch={setSearchQuery}
          showLocation
          showJobType={false}
        />
      </Box>

      <Grid container spacing={3}>
        {/* Filters Sidebar */}
        <Grid size= {{xs:12, md:3}}>
          <FiltersSidebar
            filters={filters}
            onFilterChange={setFilters}
            onClearFilters={handleClearAll}
          />
        </Grid>

        {/* Job Listings */}
        <Grid size= {{xs:12, md:9}}>
          {/* Results Header */}
          <Paper sx={{ p: 2, mb: 3, borderRadius: 2 }}>
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <Typography variant="body1">
                <strong>{sortedJobs.length}</strong> jobs found
                {sortedJobs.length !== jobs.length && (
                  <Typography component="span" variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                    (filtered from {jobs.length} total jobs)
                  </Typography>
                )}
              </Typography>
              <Box display="flex" alignItems="center" gap={2}>
                <Typography variant="body2">Sort by:</Typography>
                <SortSelect value={sortBy} onChange={setSortBy} />
              </Box>
            </Box>
          </Paper>

          {/* Job Cards */}
          {displayedJobs.length > 0 ? (
            <>
              <Grid container spacing={3}>
                {displayedJobs.map((job) => (
                  <Grid size={{ xs: 12 }} key={job.id}>
                    <JobCard job={job} />
                  </Grid>
                ))}
              </Grid>

              {/* Pagination */}
              {totalPages > 1 && (
                <Box display="flex" justifyContent="center" mt={6}>
                  <Pagination
                    count={totalPages}
                    page={page}
                    onChange={handlePageChange}
                    color="primary"
                    size="large"
                    showFirstButton
                    showLastButton
                  />
                </Box>
              )}
            </>
          ) : (
            <Paper sx={{ p: 8, textAlign: 'center', borderRadius: 2 }}>
              <Search sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
              <Typography variant="h5" gutterBottom fontWeight={600}>
                No jobs found
              </Typography>
              <Typography color="text.secondary" paragraph>
                Try adjusting your search or filters to find what youre looking for.
              </Typography>
              <Button
                variant="contained"
                startIcon={<ClearAll />}
                onClick={handleClearAll}
              >
                Clear All Filters
              </Button>
            </Paper>
          )}
        </Grid>
      </Grid>
    </Container>
  );
}