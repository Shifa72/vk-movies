import { Card, CardContent, CardMedia, Typography, CardActionArea } from '@mui/material';
import { Link } from 'react-router-dom';
import type { Movie } from '../types/movie';
import { getPosterUrl, getRating } from '../utils/movieHelpers';
import { FavoriteButton } from './FavoriteButton';
import CompareButton from './CompareButton';

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const posterUrl = getPosterUrl(movie);
  const rating = getRating(movie);

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      <CardActionArea component={Link} to={`/movie/${movie.id}`} sx={{ flex: 1 }}>
        <CardMedia
          component="img"
          height="280"
          image={posterUrl}
          alt={movie.name}
          sx={{ objectFit: 'cover' }}
        />
        <CardContent sx={{ flexGrow: 1 }}>
          <Typography variant="h6" component="h2" noWrap title={movie.name}>
            {movie.name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {movie.year ?? '—'}
          </Typography>
          {rating != null && (
            <Typography variant="body2" color="primary" sx={{ mt: 0.5 }}>
              ★ {rating.toFixed(1)}
            </Typography>
          )}
        </CardContent>
      </CardActionArea>
      <FavoriteButton movie={movie} sx={{ position: 'absolute', top: 8, right: 8 }} />
      <CompareButton movie={movie} sx={{ position: 'absolute', top: 8, right: 48 }} />
    </Card>
  );
}
