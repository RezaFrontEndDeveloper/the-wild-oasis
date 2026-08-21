import { useQuery } from "@tanstack/react-query";
import { getCabin } from "../services/apiCabins";

export default function useCabins() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["cabins"],
    queryFn: getCabin,
  });

  return { data, isLoading, isError, error };
}
