import { Link } from "react-router-dom";
import { formatDate } from "../formatDate/formatDate";

const Posts = ({ posts }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {posts.map((post) => (
      <Link
        key={post.id}
        to={`/blog/${post.slug}`}
        className="group card overflow-hidden flex flex-col"
      >
        <img src={post.image} alt={post.title} className="w-full h-48 object-cover" />
        <div className="p-6 flex-1 flex flex-col">
          <div className="flex items-center justify-between gap-3 text-sm text-neutral-500 mb-4">
            <span className="px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-500 text-xs font-semibold">
              {post.category}
            </span>
            <span>{formatDate(post.date)}</span>
          </div>
          <h3 className="text-xl font-bold text-white mb-3 group-hover:text-orange-500 transition-colors leading-tight">
            {post.title}
          </h3>
          <p className="text-neutral-400 text-sm leading-relaxed mb-6 line-clamp-3">
            {post.excerpt}
          </p>
          <div className="mt-auto flex items-center gap-3">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="w-10 h-10 rounded-full object-cover ring-2 ring-[#262626]"
            />
            <div>
              <p className="text-sm font-bold text-white">{post.author.name}</p>
              <p className="text-xs text-neutral-500">{post.author.role}</p>
            </div>
          </div>
        </div>
      </Link>
    ))}
  </div>
);

const ViewBlog = ({
  posts,
  total,
  view,
  onViewChange,
  page,
  totalPages,
  onPageChange,
  category,
  search,
  onClearFilters,
}) => {
  const hasFilter = Boolean(category);
  const hasAnyFilter = Boolean(category) || Boolean(search?.trim());

  const toggleBtn = (active) =>
    `p-2.5 rounded-lg transition-colors ${
      active ? "bg-orange-500 text-white" : "text-neutral-400 hover:text-white"
    }`;

  const navBtn =
    "w-12 h-12 flex items-center justify-center rounded-xl bg-[#161616] border border-[#262626] text-neutral-400 hover:border-orange-500/30 disabled:opacity-40 disabled:cursor-not-allowed";

  return (
    <section className="py-12 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* العدد + مسح الفلاتر + زر تبديل العرض */}
        <div className="flex items-center justify-between mb-8">
          <p className="text-neutral-400">
            عرض <span className="text-white font-bold">{total}</span> مقالات
            {hasFilter && (
              <>
                {" "}في <span className="text-orange-500 font-semibold">{category}</span>
              </>
            )}
          </p>

          <div className="flex items-center gap-4">
            <div className="flex gap-1 p-1 bg-[#161616] border border-[#262626] rounded-xl">
              <button className={toggleBtn(view === "list")} onClick={() => onViewChange("list")} aria-label="عرض قائمة">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <button className={toggleBtn(view === "grid")} onClick={() => onViewChange("grid")} aria-label="عرض شبكة">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </button>
            </div>

            {hasAnyFilter && (
              <button
                onClick={onClearFilters}
                className="flex items-center gap-1.5 text-sm text-neutral-500 hover:text-white transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                مسح الفلاتر
              </button>
            )}
          </div>
        </div>

        {/* المقالات */}
        {posts.length === 0 ? (
          <p className="text-center text-neutral-500 py-24">مفيش مقالات مطابقة للبحث.</p>
        ) : view === "grid" ? (
          <Posts posts={posts} />
        ) : (
          <div className="flex flex-col gap-6">
            {posts.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                className="group card overflow-hidden flex flex-col sm:flex-row"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full sm:w-96 h-48 sm:h-auto object-cover"
                />

                <div className="p-8 flex-1 flex flex-col">
                  {/* badge + وقت القراءة + التاريخ */}
                  <div className="flex items-center flex-wrap gap-4 text-sm text-neutral-500 mb-4">
                    <span className="px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-500 text-xs font-semibold">
                      {post.category}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {post.readTime}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {formatDate(post.date)}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-orange-500 transition-colors leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-neutral-400 text-sm leading-relaxed mb-6 line-clamp-2">
                    {post.excerpt}
                  </p>

                  {/* المؤلف + اقرأ المقال */}
                  <div className="mt-auto flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src={post.author.avatar}
                        alt={post.author.name}
                        className="w-12 h-12 rounded-full object-cover ring-2 ring-[#262626]"
                      />
                      <div>
                        <p className="text-sm font-bold text-white">{post.author.name}</p>
                        <p className="text-xs text-neutral-500">{post.author.role}</p>
                      </div>
                    </div>

                    <span className="flex items-center gap-2 text-orange-500 font-semibold text-sm">
                      <svg
                        className="w-5 h-5 transition-transform duration-300 group-hover:-translate-x-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                      </svg>
                      اقرأ المقال
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* الترقيم */}
        {totalPages > 1 && (
          <div className="mt-16 flex flex-col items-center gap-4">
            <div className="flex items-center gap-2">
              <button className={navBtn} disabled={page === 1} onClick={() => onPageChange(page - 1)} aria-label="السابق">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  onClick={() => onPageChange(n)}
                  className={`w-12 h-12 rounded-xl font-medium transition-colors ${
                    n === page
                      ? "bg-orange-500 text-white"
                      : "bg-[#161616] border border-[#262626] text-neutral-400 hover:border-orange-500/30"
                  }`}
                >
                  {n}
                </button>
              ))}

              <button className={navBtn} disabled={page === totalPages} onClick={() => onPageChange(page + 1)} aria-label="التالي">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            </div>
            <p className="text-sm text-neutral-500">صفحة {page} من {totalPages}</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ViewBlog;