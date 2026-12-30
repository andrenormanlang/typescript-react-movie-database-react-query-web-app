import { useQuery } from "@tanstack/react-query";
import { getDirector } from "../services/tmdbAPI";
import { CrewCredit } from "../types/Movie.types";

const useDirector = (directorId: string) => {
  const {
    data: directorData,
    isFetching: isFetchingDirector,
    error: directorError,
  } = useQuery<CrewCredit | undefined>(["director", directorId], () =>
    getDirector(Number(directorId))
  );

  return {
    directorData: directorData ? [directorData] : [], // Wrap in an array if not null
    isFetchingDirector,
    directorError,
  };
};

export default useDirector;
