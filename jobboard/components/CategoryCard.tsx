import { Card, CardContent, Typography, Box } from '@mui/material';
import { ArrowForward } from '@mui/icons-material';
import Link from 'next/link';

interface Category {
  id: string;
  name: string;
  jobCount: number;
  icon: string;
  color: string;
}

interface CategoryCardProps {
  category: Category;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Card
      component={Link}
      href={`/jobs?category=${category.id}`}
      sx={{
        borderRadius: 2,
        textDecoration: 'none',
        '&:hover': {
          boxShadow: 4,
          transform: 'translateY(-4px)',
          transition: 'all 0.3s ease',
        },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box
          sx={{
            width: 56,
            height: 56,
            bgcolor: `${category.color}.light`,
            borderRadius: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mb: 2,
          }}
        >
          <Typography variant="h4" color={`${category.color}.main`}>
            {category.icon}
          </Typography>
        </Box>
        <Typography variant="h6" fontWeight={600} gutterBottom>
          {category.name}
        </Typography>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="body2" color="text.secondary">
            {category.jobCount} jobs
          </Typography>
          <ArrowForward fontSize="small" color="action" />
        </Box>
      </CardContent>
    </Card>
  );
}