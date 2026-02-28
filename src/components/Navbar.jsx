import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#051F20]">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
        {/* Brand */}
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[#8EB69B] text-sm font-bold text-[#051F20]">
            FW
          </div>
          <span className="text-sm font-semibold text-[#DAF1DE]">
            FormWidget
          </span>
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <button className="rounded-lg bg-[#235347] px-3 py-1.5 text-sm font-medium text-[#DAF1DE] transition hover:bg-[#163832]">
            <Link to="/createform" >
              New Form
            </Link>
          </button>

          {/* Live Demo Button */}
          <a
            href="/demo/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-[#235347] px-3 py-1.5 text-sm font-medium text-[#DAF1DE] transition hover:bg-[#163832]"
          >
            Live Demo
          </a>



          <div className="h-8 w-8 rounded-full bg-[#163832] text-xs font-medium text-[#DAF1DE] flex items-center justify-center">
            A
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden rounded-md bg-[#163832] px-2 py-1.5 text-sm text-[#DAF1DE]"
        >
          Menu
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="border-t border-white/10 bg-[#051F20] md:hidden">
          <div className="flex flex-col gap-2 px-4 py-3">
            <button className="rounded-md bg-[#235347] px-3 py-2 text-left text-sm font-medium text-[#DAF1DE] hover:bg-[#163832]">
              <Link to="/createform" >
                New Form
              </Link>
            </button>
            <button className="rounded-md px-3 py-2 text-left text-sm text-[#8EB69B] hover:bg-white/5">
              Profile
            </button>
            <button className="rounded-md px-3 py-2 text-left text-sm text-[#8EB69B] hover:bg-white/5">
              Logout
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;