const baseBtn =
  "px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300";
const activeBtn = "bg-gradient-to-r from-orange-500 to-orange-600 text-white";
const inactiveBtn =
  "bg-[#161616] text-neutral-400 border border-[#262626] hover:border-orange-500/30";

const SearchInBlog = ({
  search,
  onSearch,
  category,
  onCategory,
  categories,
}) => {
  return (
    <div className="sticky top-20 z-40 bg-[#0a0a0a] backdrop-blur-xl border-b border-[#262626]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="ابحث في المقالات..."
              className="w-full py-3 pl-12 pr-5 rounded-xl bg-[#161616] border border-[#262626] text-white placeholder:text-neutral-500 focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/30 transition-colors"
              value={search}
              onChange={(e) => onSearch(e.target.value)}
            />
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            <button
              onClick={() => onCategory("")}
              className={`${baseBtn} ${!category ? activeBtn : inactiveBtn}`}
            >
              جميع المقالات
            </button>
            {categories.map((name) => (
              <button
                key={name}
                onClick={() => onCategory(name)}
                className={`${baseBtn} ${category === name ? activeBtn : inactiveBtn}`}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchInBlog;
