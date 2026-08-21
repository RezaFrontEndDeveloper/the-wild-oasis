import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addCabin } from "../services/apiCabins";
import toast from "react-hot-toast";

export default function useAddCabin() {
  const queryClient = useQueryClient();
  const { mutate, isPending } = useMutation({
    mutationFn: addCabin,
    onSuccess: () => {
      toast.success("add cabin is succesfully");
      queryClient.invalidateQueries({
        queryKey: ["cabins"],
      });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  return { mutate, isPending };
}
