import { useQuery } from '@tanstack/react-query';
import { getDirector } from '../services/tmdbAPI';
import { CrewCredit } from '../types/Movie.types';

const useFetchDirector = (directorId: string) => {
  const {
    data: directorData,
    isFetching: isFetchingDirector,
    error: directorError
  } = useQuery<CrewCredit>(['director', directorId], () => getDirector(Number(directorId)));

  return {
    directorData,
    isFetchingDirector,
    directorError
  };
};

export default useFetchDirector;
