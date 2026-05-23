export default function Footer() {
  return (
    <footer className="p-8">
      <div className="c flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-24">
          <img src="/src/images/logo.svg" alt="Site Logotype" className="w-24" />

          <div className="flex flex-col gap-2 text-sm md:text-base">
            <p>Тел: +38 (123) 456 78 90</p>
            <p>E-Mail: <a href="mailto:codingmagic@gmail.com" className="hover:underline">codingmagic@gmail.com</a></p>
          </div>

          <div className="flex gap-4 flex-col">
            <a href="#" className="hover:text-blue-500 transition">Facebook</a>
            <a href="#" className="hover:text-blue-400 transition">Twitter</a>
            <a href="#" className="hover:text-pink-500 transition">Instagram</a>
          </div>
        </div>

        <div className="text-sm md:text-base">
          &copy; {new Date().getFullYear()} CodingMagic. <br/> Всі права захищені.
        </div>
      </div>
    </footer>
  );
}