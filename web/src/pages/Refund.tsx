import { useState } from "react";
import { CATEGORIES, CATEGORIES_KEYS } from "../utils/categories";

import { Input } from "../components/Input";
import { Select } from "../components/Select";
import { Button } from "../components/Button";

export function Refund() {
  const [category, setCategory] = useState("");

  return (
    <form className="bg-gray-500 w-full rounded-xl flex flex-col p-10 gap-6 lg:min-w-lg">
      <header>
        <h1 className="text-xl font-bold text-gray-100">
          Solicitação de Reembolso
        </h1>
        <p className="text-sm text-gray-200 mt-2 mb-4">
          Dados da despesa para solicitar reembolso.
        </p>
      </header>

      <Input required legend="Nome da solicitação" />
      <Select
        required
        legend="Categoria"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        {CATEGORIES_KEYS.map((key) => (
          <option key={key} value={key}>
            {CATEGORIES[key].name}
          </option>
        ))}
      </Select>

      <Button>Enviar</Button>
    </form>
  );
}
