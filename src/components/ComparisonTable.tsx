import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import type { Movie } from '../types/movie';
import { getPosterUrl } from '../utils/movieHelpers';

interface ComparisonTableProps {
  movies: [Movie] | [Movie, Movie];
}

export function ComparisonTable({ movies }: ComparisonTableProps) {
  const [m1, m2] = movies;
  const single = movies.length === 1;

  const rows = [
    { label: 'Постер', a: m1 && getPosterUrl(m1) ? <img src={getPosterUrl(m1)!} alt="" style={{ maxHeight: 120 }} /> : '—', b: m2 && getPosterUrl(m2) ? <img src={getPosterUrl(m2)!} alt="" style={{ maxHeight: 120 }} /> : '—' },
    { label: 'Название', a: m1?.name ?? '—', b: m2?.name ?? '—' },
    { label: 'Год', a: m1?.year ?? '—', b: m2?.year ?? '—' },
    { label: 'Рейтинг', a: m1?.rating ? (typeof m1.rating === 'object' ? m1.rating.kp : m1.rating) : '—', b: m2?.rating ? (typeof m2.rating === 'object' ? m2.rating.kp : m2.rating) : '—' },
    { label: 'Жанры', a: m1?.genres?.map((g) => g.name).join(', ') ?? '—', b: m2?.genres?.map((g) => g.name).join(', ') ?? '—' },
    { label: 'Длительность', a: m1?.movieLength ? `${m1.movieLength} мин` : '—', b: m2?.movieLength ? `${m2.movieLength} мин` : '—' },
  ];

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Параметр</TableCell>
            <TableCell>Фильм 1</TableCell>
            {!single && <TableCell>Фильм 2</TableCell>}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row, i) => (
            <TableRow key={i}>
              <TableCell><strong>{row.label}</strong></TableCell>
              <TableCell>{row.a}</TableCell>
              {!single && <TableCell>{row.b}</TableCell>}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
