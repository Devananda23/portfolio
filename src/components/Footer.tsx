export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-400 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Brand */}
          <p className="text-sm font-medium">
            <span className="text-blue-400 font-bold">Devananda R</span>
            <span className="mx-2 text-gray-600">·</span>
            B.Tech CSE Student
          </p>

          {/* Copyright */}
          <p className="text-xs text-gray-500">
            © {year} Devananda R. All rights reserved.
          </p>

          {/* Nav links */}
          <nav className="flex items-center gap-4 text-xs">
            {["About", "Skills", "Projects", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="hover:text-blue-400 transition-colors duration-200"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
