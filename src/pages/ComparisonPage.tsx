import { useComparison } from '../hooks/useComparison';
import type { Movie } from '../types/movie';
import { Box, Typography } from '@mui/material';
import { ComparisonTable } from '../components/ComparisonTable';

export function ComparisonPage() {
  const { compareList } = useComparison();

  if (compareList.length === 0) {
    return (
      <Box py={4}>
        <Typography variant="h5" color="text.secondary">
          Режим сравнения
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Выберите до 2 фильмов для сравнения. Нажмите кнопку сравнения на карточке или странице
          фильма.
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 2 }}>
        Сравнение фильмов
      </Typography>
      <ComparisonTable movies={compareList as [Movie] | [Movie, Movie]} />
    </Box>
  );
}
