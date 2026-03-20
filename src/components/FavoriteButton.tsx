import { useState } from 'react';
import { IconButton } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { useFavorites } from '../hooks/useFavorites';
import ConfirmModal from './ConfirmModal';
import type { Movie } from '../types/movie';

interface FavoriteButtonProps {
  movie: Movie;
  sx?: object;
}

export function FavoriteButton({ movie, sx }: FavoriteButtonProps) {
  const { isFavorite, addToFavorites, removeFavorite } = useFavorites();
  const [modalOpen, setModalOpen] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isFavorite(movie.id)) {
      removeFavorite(movie.id);
    } else {
      setModalOpen(true);
    }
  };

  const handleConfirm = () => {
    addToFavorites(movie);
    setModalOpen(false);
  };

  const handleCancel = () => {
    setModalOpen(false);
  };

  return (
    <>
      <IconButton
        onClick={handleClick}
        sx={{
          bgcolor: 'rgba(255,255,255,0.9)',
          '&:hover': { bgcolor: 'rgba(255,255,255,1)' },
          ...sx,
        }}
        size="small"
        aria-label={isFavorite(movie.id) ? 'Удалить из избранного' : 'Добавить в избранное'}
      >
        {isFavorite(movie.id) ? (
          <FavoriteIcon color="error" />
        ) : (
          <FavoriteBorderIcon color="action" />
        )}
      </IconButton>
      <ConfirmModal
        open={modalOpen}
        title="Добавить в избранное"
        message={`Добавить фильм «${movie.name}» в избранное?`}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
      />
    </>
  );
}
