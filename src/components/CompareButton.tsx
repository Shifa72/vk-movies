import { IconButton, Tooltip } from '@mui/material';
import BalanceIcon from '@mui/icons-material/Balance';
import { useComparison } from '../hooks/useComparison';
import type { Movie } from '../types/movie';

interface CompareButtonProps {
  movie: Movie;
  sx?: object;
}

export default function CompareButton({ movie, sx }: CompareButtonProps) {
  const { selectedMovies, toggleMovie } = useComparison();
  const isSelected = selectedMovies.some((m) => m.id === movie.id);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleMovie(movie);
  };

  return (
    <Tooltip title={isSelected ? 'Убрать из сравнения' : 'Добавить к сравнению'}>
      <IconButton
        onClick={handleClick}
        sx={{
          bgcolor: isSelected ? 'primary.light' : 'rgba(255,255,255,0.9)',
          color: isSelected ? 'primary.contrastText' : undefined,
          '&:hover': { bgcolor: isSelected ? 'primary.main' : 'rgba(255,255,255,1)' },
          ...sx,
        }}
        size="small"
      >
        <BalanceIcon fontSize="small" />
      </IconButton>
    </Tooltip>
  );
}
