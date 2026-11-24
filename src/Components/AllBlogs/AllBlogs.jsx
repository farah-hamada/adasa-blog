import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import Blog from "../Blog/Blog";
import SearchInBlog from "../SearchInBlog/SearchInBlog";
import ViewBlog from "../ViewBlog/ViewBlog";
import { data } from "./Data/Data";

const POSTS_PER_PAGE = 6;

const AllBlogs = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") || ""; 

  const [search, setSearch] = useState("");
  const [view, setView] = useState("grid");
  const [page, setPage] = useState(1);

  const handleCategory = (name) => {
    setSearchParams(name ? { category: name } : {});
    setPage(1);
  };

  const handleSearch = (value) => {
    setSearch(value);
    setPage(1);
  };

  const handleClearFilters = () => {
  setSearchParams({});   // يمسح الكاتيجوري من الـ URL
  setSearch("");
  setPage(1);
};

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return data.posts.filter((post) => {
      const matchCategory = !category || post.category === category;
      const matchSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((tag) => tag.toLowerCase().includes(q));
      return matchCategory && matchSearch;
    });
  }, [search, category]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / POSTS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const visiblePosts = filtered.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  return (
    <>
      <Blog />
      <SearchInBlog
        search={search}
        onSearch={handleSearch}
        category={category}
        onCategory={handleCategory}
        categories={data.categories.map((c) => c.name)}
      />
     <ViewBlog
  posts={visiblePosts}
  total={filtered.length}
  view={view}
  onViewChange={setView}
  page={currentPage}
  totalPages={totalPages}
  onPageChange={setPage}
  category={category}
  search={search}
  onClearFilters={handleClearFilters}
/>
    </>
  );
};

export default AllBlogs;