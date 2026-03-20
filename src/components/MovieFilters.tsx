import {
  Box,
  Chip,
  FormControl,
  InputLabel,
  MenuItem,
  OutlinedInput,
  Select,
  Slider,
  Typography,
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material';

export interface FilterValues {
  genres: string[];
  ratingMin: number;
  ratingMax: number;
  yearMin: number;
  yearMax: number;
}

interface MovieFiltersProps {
  genres: string[];
  availableGenres: string[];
  values: FilterValues;
  onChange: (values: FilterValues) => void;
  genresLoading?: boolean;
}

export function MovieFilters({
  genres,
  availableGenres,
  values,
  onChange,
  genresLoading = false,
}: MovieFiltersProps) {
  const currentYear = new Date().getFullYear();

  const handleGenreChange = (event: SelectChangeEvent<string[]>) => {
    const v = event.target.value;
    const selected = typeof v === 'string' ? v.split(',') : v;
    onChange({ ...values, genres: selected });
  };

  const handleRatingChange = (_: unknown, value: number | number[]) => {
    const [min, max] = value as number[];
    onChange({ ...values, ratingMin: min, ratingMax: max });
  };

  const handleYearChange = (_: unknown, value: number | number[]) => {
    const [min, max] = value as number[];
    onChange({ ...values, yearMin: min, yearMax: max });
  };

  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mb: 3 }}>
      <FormControl sx={{ minWidth: 280 }}>
        <InputLabel>Жанры</InputLabel>
        <Select
          multiple
          value={genres}
          onChange={handleGenreChange}
          input={<OutlinedInput label="Жанры" />}
          renderValue={(selected) => (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
              {selected.map((g) => (
                <Chip key={g} label={g} size="small" />
              ))}
            </Box>
          )}
        >
          {genresLoading ? (
            <MenuItem disabled>Загрузка...</MenuItem>
          ) : (
            availableGenres.map((g) => (
            <MenuItem key={g} value={g}>
              {g}
            </MenuItem>
          ))
          )}
        </Select>
      </FormControl>

      <Box sx={{ minWidth: 200 }}>
        <Typography gutterBottom>Рейтинг: {values.ratingMin} - {values.ratingMax}</Typography>
        <Slider
          value={[values.ratingMin, values.ratingMax]}
          onChange={handleRatingChange}
          valueLabelDisplay="auto"
          min={0}
          max={10}
          step={0.5}
        />
      </Box>

      <Box sx={{ minWidth: 200 }}>
        <Typography gutterBottom>
          Год: {values.yearMin} - {values.yearMax}
        </Typography>
        <Slider
          value={[values.yearMin, values.yearMax]}
          onChange={handleYearChange}
          valueLabelDisplay="auto"
          min={1990}
          max={currentYear}
          step={1}
        />
      </Box>
    </Box>
  );
}
