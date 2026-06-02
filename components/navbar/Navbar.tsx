import Container from "../ui/Container";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur-md">
      <Container>
        <div className="flex h-24 items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="
  flex
  h-10
  w-10
  items-center
  justify-center
  rounded-xl
  bg-gradient-to-br
  from-red-500
  to-orange-400
  text-white
  font-bold
  "
            >
              AI
            </div>

            <div>
              <h1 className="font-bold text-xl">Lamatic</h1>
            </div>
          </div>

          <div className="hidden gap-8 md:flex">
            <a href="#">Product</a>
            <a href="#">Solutions</a>
            <a href="#">Docs</a>
            <a href="#">Resources</a>
            <a href="#">Pricing</a>
          </div>

          <button
            className="
            rounded-xl
            bg-gradient-to-r
from-red-500
to-red-400
            px-5
            py-3
            font-medium
            text-white
            transition
            hover:scale-105
hover:shadow-lg
hover:shadow-red-500/20
            "
          >
            Talk to Sales
          </button>
        </div>
      </Container>
    </nav>
  );
}
