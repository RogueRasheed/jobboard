'use client';

import { useState } from 'react';
import {
  TextField,
  InputAdornment,
  Button,
  Box,
  Paper,
} from '@mui/material';
import { Search, LocationOn, WorkOutline } from '@mui/icons-material';

interface SearchBarProps {
  onSearch?: (query: string) => void;
  placeholder?: string;
  showLocation?: boolean;
  showJobType?: boolean;
  compact?: boolean;
}

export default function SearchBar({
  onSearch,
  placeholder = "Search jobs, companies, or keywords...",
  showLocation = true,
  compact = false,
}: SearchBarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchQuery);
    }
  };

  if (compact) {
    return (
      <Paper component="form" onSubmit={handleSubmit} sx={{ p: 1, display: 'flex', alignItems: 'center' }}>
        <TextField
          fullWidth
          placeholder={placeholder}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          variant="standard"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
            disableUnderline: true,
          }}
          sx={{ ml: 1 }}
        />
        <Button type="submit" variant="contained" sx={{ ml: 2 }}>
          Search
        </Button>
      </Paper>
    );
  }

  return (
    <Paper component="form" onSubmit={handleSubmit} sx={{ p: 2, borderRadius: 2 }}>
      <Box display="flex" alignItems="center" gap={2}>
        <TextField
          fullWidth
          placeholder="Job title, keywords, or company"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <WorkOutline />
              </InputAdornment>
            ),
          }}
        />
        
        {showLocation && (
          <TextField
            fullWidth
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LocationOn />
                </InputAdornment>
              ),
            }}
          />
        )}
        
        <Button type="submit" variant="contained" size="large" startIcon={<Search />}>
          Search
        </Button>
      </Box>
    </Paper>
  );
}