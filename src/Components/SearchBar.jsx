import React from "react";
import { Search, X } from "lucide-react";

const SearchBar = ({ value = "", onSearch }) => {
  return (
    <div className="relative w-full shrink-0 lg:w-80">
      <Search
        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
        aria-hidden="true"
      />
      <input
        type="search"
        value={value}
        placeholder="Search courses"
        aria-label="Search courses"
        className="h-11 w-full rounded-xl border border-slate-200 bg-white shadow-sm pl-10 pr-10 text-sm text-[#030A21] placeholder:text-slate-400 transition-colors focus:border-[#00D9B7] focus:outline-none focus:ring-4 focus:ring-[#00D9B7]/15 [&::-webkit-search-cancel-button]:hidden"
        onChange={(e) => onSearch(e.target.value)}
      />
      {value && (
        <button
          type="button"
          onClick={() => onSearch("")}
          aria-label="Clear search"
          className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
