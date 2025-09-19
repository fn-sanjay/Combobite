import { useMutation } from "@tanstack/react-query"
import { api } from "@/lib/api"

type LoginInput = {
  email: string
  password: string
}

export const useLogin = () => {
  return useMutation({
    mutationFn: async ({ email, password }: LoginInput) => {
      const response = await api.post("/auth/login", {
        email,
        password,
      })
      return response.data // { access_token: "..." }
    },
  })
}
