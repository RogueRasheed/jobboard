'use client';

import * as React from 'react';
import Image from 'next/image'
import {
  AppBar,
  Toolbar,
  Button,
  IconButton,
  InputBase,
  Box,
  Menu,
  MenuItem,
  Badge,
  Container,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Search as SearchIcon,
  Notifications as NotificationsIcon,
  Person as PersonIcon,
  Menu as MenuIcon,
  ArrowDropDown as ArrowDropDownIcon,
} from '@mui/icons-material';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [mobileMenuAnchor, setMobileMenuAnchor] = React.useState<null | HTMLElement>(null);
  const pathname = usePathname();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleProfileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setMobileMenuAnchor(null);
  };

  const handleMobileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setMobileMenuAnchor(event.currentTarget);
  };

  const isActive = (path: string) => pathname === path;

  const navItems = [
    { label: 'Browse Jobs', path: '/jobs' },
    { label: 'Companies', path: '/companies' },
    { label: 'Career Advice', path: '/career-advice' },
  ];

  return (
    <AppBar 
      position="sticky" 
      elevation={0}
      sx={{
        backgroundColor: 'white',
        color: 'text.primary',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ minHeight: 64 }}>
          
          {/* Logo */}
          <Box sx={{ display: 'flex', alignItems: 'center', mr: 4 }}>
            <Box sx={{ position: 'relative', width: 180, height: 60, mr: 1 }}>
              <Image
                src="/images/joblogo.png"
                alt="JobBoard logo"
                fill
                style={{ objectFit: 'contain' }}
                priority
              />
            </Box>
          </Box>

          {/* Desktop Navigation */}
          {!isMobile && (
            <Box sx={{ display: 'flex', flexGrow: 1, gap: 2 }}>
              {navItems.map((item) => (
                <Button
                  key={item.path}
                  component={Link}
                  href={item.path}
                  sx={{
                    color: isActive(item.path) ? 'primary.main' : 'text.primary',
                    fontWeight: isActive(item.path) ? 600 : 400,
                    '&:hover': {
                      backgroundColor: 'action.hover',
                    },
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Box>
          )}

          {/* Search Bar - Desktop */}
          {!isMobile && (
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                backgroundColor: 'action.hover',
                borderRadius: 1,
                px: 2,
                py: 0.5,
                mr: 3,
                flexGrow: 1,
                maxWidth: 500,
              }}
            >
              <SearchIcon sx={{ color: 'text.secondary', mr: 1 }} />
              <InputBase
                placeholder="Search jobs, companies, or keywords..."
                sx={{ flexGrow: 1 }}
              />
            </Box>
          )}

          {/* Right Side Actions */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {/* Mobile Menu Button */}
            {isMobile && (
              <IconButton
                size="large"
                onClick={handleMobileMenuOpen}
                sx={{ color: 'text.primary' }}
              >
                <MenuIcon />
              </IconButton>
            )}

            {/* Mobile Search Icon */}
            {isMobile && (
              <IconButton size="large" sx={{ color: 'text.primary' }}>
                <SearchIcon />
              </IconButton>
            )}

            {/* Notifications */}
            <IconButton size="large" sx={{ color: 'text.primary' }}>
              <Badge badgeContent={3} color="error">
                <NotificationsIcon />
              </Badge>
            </IconButton>

            {/* Post Job Button */}
            <Button
              variant="contained"
              component={Link}
              href="/post-job"
              sx={{
                display: { xs: 'none', sm: 'flex' },
                ml: 1,
                textTransform: 'none',
                fontWeight: 600,
              }}
            >
              Post a Job
            </Button>

            {/* User Profile */}
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <IconButton
                onClick={handleProfileMenuOpen}
                sx={{
                  color: 'text.primary',
                  ml: 1,
                }}
              >
                <PersonIcon />
                {!isMobile && <ArrowDropDownIcon />}
              </IconButton>
            </Box>
          </Box>

          {/* Profile Dropdown Menu */}
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
            PaperProps={{
              sx: {
                mt: 1.5,
                minWidth: 200,
              },
            }}
          >
            <MenuItem onClick={handleMenuClose} component={Link} href="/profile">
              My Profile
            </MenuItem>
            <MenuItem onClick={handleMenuClose} component={Link} href="/my-jobs">
              My Applications
            </MenuItem>
            <MenuItem onClick={handleMenuClose} component={Link} href="/saved-jobs">
              Saved Jobs
            </MenuItem>
            <MenuItem onClick={handleMenuClose} component={Link} href="/settings">
              Settings
            </MenuItem>
            <MenuItem onClick={handleMenuClose} sx={{ color: 'error.main' }}>
              Sign Out
            </MenuItem>
          </Menu>

          {/* Mobile Menu */}
          <Menu
            anchorEl={mobileMenuAnchor}
            open={Boolean(mobileMenuAnchor)}
            onClose={handleMenuClose}
            PaperProps={{
              sx: {
                mt: 1.5,
                minWidth: 200,
              },
            }}
          >
            {navItems.map((item) => (
              <MenuItem
                key={item.path}
                onClick={handleMenuClose}
                component={Link}
                href={item.path}
                selected={isActive(item.path)}
              >
                {item.label}
              </MenuItem>
            ))}
            <MenuItem
              onClick={handleMenuClose}
              component={Link}
              href="/post-job"
              sx={{ color: 'primary.main', fontWeight: 600 }}
            >
              Post a Job
            </MenuItem>
          </Menu>
        </Toolbar>

        {/* Mobile Search Bar */}
        {isMobile && (
          <Box sx={{ px: 2, pb: 2, display: { xs: 'block', md: 'none' } }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                backgroundColor: 'action.hover',
                borderRadius: 1,
                px: 2,
                py: 1,
              }}
            >
              <SearchIcon sx={{ color: 'text.secondary', mr: 1 }} />
              <InputBase
                placeholder="Search jobs..."
                sx={{ flexGrow: 1 }}
              />
            </Box>
          </Box>
        )}
      </Container>
    </AppBar>
  );
}