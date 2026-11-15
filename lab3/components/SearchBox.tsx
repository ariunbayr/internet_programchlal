
"use client";

type SearchBoxProps = {
  search: string;
  onSearchChange: (value: string) => void;
};

export default function SearchBox({
  search,
  onSearchChange,
}: SearchBoxProps) {
  return (
    <input
      type="text"
      value={search}
      onChange={(e) => onSearchChange(e.target.value)}
      placeholder="🔍 Номын нэрээр хайх..."
      className="book-search"
    />
  );
}
 