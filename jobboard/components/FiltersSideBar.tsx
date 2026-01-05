'use client';

import {
  Box,
  Paper,
  Typography,
  FormControl,
  Select,
  MenuItem,
  Slider,
  Chip,
  Stack,
  Button,
  Divider,
} from '@mui/material';
import { FilterList, ClearAll } from '@mui/icons-material';

type Filters = {
  jobType: string;
  location: string;
  experience: string;
  salaryRange: [number, number];
};

interface FiltersSidebarProps {
  filters: Filters;
  onFilterChange: (filters: Filters) => void;
  onClearFilters: () => void;
}

export default function FiltersSidebar({
  filters,
  onFilterChange,
  onClearFilters,
}: FiltersSidebarProps) {
  const jobTypes = ['All', 'Full-time', 'Part-time', 'Contract', 'Remote', 'Internship'];
  const locations = ['All', 'Remote', 'New York, NY', 'San Francisco, CA', 'Austin, TX', 'Boston, MA'];
  const experienceLevels = ['All', 'Entry Level', 'Mid Level', 'Senior', 'Executive'];

  const hasActiveFilters = 
    filters.jobType !== 'All' || 
    filters.location !== 'All' || 
    filters.experience !== 'All' ||
    filters.salaryRange[0] > 0 || 
    filters.salaryRange[1] < 200000;

  return (
    <Paper sx={{ p: 3, borderRadius: 2, position: 'sticky', top: 20 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box display="flex" alignItems="center">
          <FilterList sx={{ mr: 1 }} />
          <Typography variant="h6" fontWeight={600}>
            Filters
          </Typography>
        </Box>
        {hasActiveFilters && (
          <Button
            startIcon={<ClearAll />}
            onClick={onClearFilters}
            size="small"
            color="inherit"
          >
            Clear All
          </Button>
        )}
      </Box>

      {/* Job Type Filter */}
      <Box mb={3}>
        <Typography variant="subtitle2" fontWeight={600} gutterBottom>
          Job Type
        </Typography>
        <FormControl fullWidth size="small">
          <Select
            value={filters.jobType}
            onChange={(e) => onFilterChange({ ...filters, jobType: e.target.value })}
          >
            {jobTypes.map((type) => (
              <MenuItem key={type} value={type}>
                {type}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {/* Location Filter */}
      <Box mb={3}>
        <Typography variant="subtitle2" fontWeight={600} gutterBottom>
          Location
        </Typography>
        <FormControl fullWidth size="small">
          <Select
            value={filters.location}
            onChange={(e) => onFilterChange({ ...filters, location: e.target.value })}
          >
            {locations.map((location) => (
              <MenuItem key={location} value={location}>
                {location}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {/* Experience Level */}
      <Box mb={3}>
        <Typography variant="subtitle2" fontWeight={600} gutterBottom>
          Experience Level
        </Typography>
        <FormControl fullWidth size="small">
          <Select
            value={filters.experience}
            onChange={(e) => onFilterChange({ ...filters, experience: e.target.value })}
          >
            {experienceLevels.map((level) => (
              <MenuItem key={level} value={level}>
                {level}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {/* Salary Range */}
      <Box mb={3}>
        <Typography variant="subtitle2" fontWeight={600} gutterBottom>
          Salary Range
        </Typography>
        <Slider
          value={filters.salaryRange}
          onChange={(_, newValue) => onFilterChange({ ...filters, salaryRange: newValue as [number, number] })}
          valueLabelDisplay="auto"
          min={0}
          max={200000}
          step={10000}
          valueLabelFormat={(value) => `$${value.toLocaleString()}`}
        />
        <Box display="flex" justifyContent="space-between" mt={1}>
          <Typography variant="caption">
            ${filters.salaryRange[0].toLocaleString()}
          </Typography>
          <Typography variant="caption">
            ${filters.salaryRange[1].toLocaleString()}
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ my: 2 }} />

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <Box>
          <Typography variant="subtitle2" fontWeight={600} gutterBottom>
            Active Filters
          </Typography>
          <Stack direction="row" flexWrap="wrap" gap={1}>
            {filters.jobType !== 'All' && (
              <Chip 
                label={`Type: ${filters.jobType}`} 
                size="small" 
                onDelete={() => onFilterChange({ ...filters, jobType: 'All' })}
              />
            )}
            {filters.location !== 'All' && (
              <Chip 
                label={`Location: ${filters.location}`} 
                size="small" 
                onDelete={() => onFilterChange({ ...filters, location: 'All' })}
              />
            )}
            {filters.experience !== 'All' && (
              <Chip 
                label={`Exp: ${filters.experience}`} 
                size="small" 
                onDelete={() => onFilterChange({ ...filters, experience: 'All' })}
              />
            )}
          </Stack>
        </Box>
      )}
    </Paper>
  );
}