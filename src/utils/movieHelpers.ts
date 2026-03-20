import type { Movie } from '../types/movie';

/** Оценка полноты данных — для сортировки: полные карточки вверх */
export function getMovieCompletenessScore(movie: Movie): number {
  let score = 0;
  if (getPosterUrl(movie)) score += 3; // постер — главный визуал
  if (movie.name?.trim()) score += 2; // название обязательно
  if (movie.year != null && movie.year > 0) score += 1; // год
  const r = getRating(movie);
  if (r != null && r > 0) score += 1; // рейтинг с голосами
  return score;
}

export function sortMoviesByCompleteness(movies: Movie[]): Movie[] {
  return [...movies].sort((a, b) => getMovieCompletenessScore(b) - getMovieCompletenessScore(a));
}

export function getPosterUrl(movie: Movie): string | undefined {
  const poster = movie.poster;
  if (!poster) return undefined;
  if (typeof poster === 'object' && 'url' in poster) {
    return poster.url;
  }
  return undefined;
}

export function getRating(movie: Movie): number | undefined {
  const rating = movie.rating;
  if (rating == null) return undefined;
  if (typeof rating === 'object' && 'kp' in rating) return rating.kp;
  if (typeof rating === 'number') return rating;
  return undefined;
}

export function getYear(movie: Movie): number | undefined {
  return movie.year;
}
