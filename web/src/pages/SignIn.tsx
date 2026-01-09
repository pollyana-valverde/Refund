import { useActionState } from "react";
import z, { ZodError } from "zod";

import { Input } from "../components/Input";
import { Button } from "../components/Button";

const signInSchema = z.object({
  email: z.email({ message: "E-mail ou senha inválidos" }),
  password: z.string().trim().min(1, { message: "Informe a senha" }),
});

export function SignIn() {
  // const [email, setEmail] = useState("");
  // const [password, setPassword] = useState("");
  // const [isLoading, setIsLoading] = useState(false);/
  const [state, formAction, isLoading] = useActionState(handleSignIn, null);

  async function handleSignIn(_: any, formData: FormData) {
    try {
      const data = signInSchema.parse({
        email: formData.get("email"),
        password: formData.get("password"),
      });

      console.log("Login realizado com sucesso:", data);

      await new Promise((resolve) => setTimeout(resolve, 2000));
    } catch (error) {
      console.log(error);

      if (error instanceof ZodError) {
        const errors = error.issues.map((err) => err.message).join("\n");

        return {message: errors};
      }

      return {message: "Erro ao fazer login. Tente novamente."};
    }
  }

  return (
    <form action={formAction} className="w-full flex flex-col gap-4">
      <Input
        name="email"
        required
        legend="Email"
        type="email"
        placeholder="seu@email.com"
        // onChange={(e) => setEmail(e.target.value)}
      />

      <Input
        name="password"
        required
        legend="Senha"
        type="password"
        placeholder="********"
        // onChange={(e) => setPassword(e.target.value)}
      />

      <p className="text-sm text-red-600 text-center my-4 font-medium">{state?.message}</p>

      <Button type="submit" isLoading={isLoading}>
        Entrar
      </Button>

      <a
        href="/signup"
        className="text-sm font-semibold text-gray-100 mt-10 mb-4 text-center hover:text-green-800 transition ease-linear"
      >
        Criar conta
      </a>
    </form>
  );
}
