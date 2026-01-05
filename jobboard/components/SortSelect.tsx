'use client';

import { FormControl, Select, MenuItem, InputLabel } from '@mui/material';
import { Sort } from '@mui/icons-material';

interface SortSelectProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SortSelect({ value, onChange }: SortSelectProps) {
  const sortOptions = [
    { value: 'recent', label: 'Most Recent' },
    { value: 'salary-high', label: 'Salary: High to Low' },
    { value: 'salary-low', label: 'Salary: Low to High' },
    { value: 'relevant', label: 'Most Relevant' },
  ];

  return (
    <FormControl sx={{ minWidth: 180 }} size="small">
      <InputLabel>Sort by</InputLabel>
      <Select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        label="Sort by"
        startAdornment={<Sort fontSize="small" sx={{ mr: 1 }} />}
      >
        {sortOptions.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}