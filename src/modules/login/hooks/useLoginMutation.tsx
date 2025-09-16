import { useMutation } from "@tanstack/react-query"
import { login } from "../services/login-service"

const useLoginMutation = () => {

    const useLoginMutation = useMutation({
        mutationFn: login,
        onSuccess: () => {
            console.log("from success");
        },
        onError: (error) => {
            console.log(error);
        }
    })

  return useLoginMutation;
}
export default useLoginMutation