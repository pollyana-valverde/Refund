export function NotFound() {
  return (
    <div className="w-screen h-screen flex flex-col items-center justify-center">
      <h1 className="text-gray-100 text-2xl font-semibold mb-10">Oop's essa página não existe. 🥲</h1>

      <a href="/" className="font-semibold text-center text-green-100 hover:text-green-200 transition ease-linear">Voltar para o início</a>
    </div>
  );
}