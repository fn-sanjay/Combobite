import { useMutation } from "@tanstack/react-query"
import { api } from "@/lib/api"

type RegisterInput = {
  name: string
  email: string
  password: string
}

export const useRegister = () => {
  return useMutation({
    mutationFn: async (data: RegisterInput) => {
      const response = await api.post("/auth/register", data)
      return response.data
    },
  })
}
