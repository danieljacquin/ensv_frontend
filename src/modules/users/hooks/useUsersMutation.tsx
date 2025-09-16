import { useMutation, useQueryClient } from "@tanstack/react-query";
import { create, remove, update } from "../services/usersService";

export const useUsersMutation = () => {
  const queryClient = useQueryClient();

  const userCreateMutation = useMutation({
    mutationFn: create,
    onSuccess: () => {
      console.log("onSuccess");
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: (error) => {
      console.log(error);
    },
  });

  const userUpdateMutation = useMutation({
    mutationFn: update,
    onSuccess: () => {
      console.log('entro en success');
        queryClient.invalidateQueries({ queryKey: ["users"] });
      },
      onError: (error) => {
        console.log(error);
      },
  });

  const userDeleteMutation = useMutation({
    mutationFn: remove,
    onSuccess: ()  => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: (error) => {
      console.log(error);
    },
  })

  return {userCreateMutation, userUpdateMutation, userDeleteMutation};
};
