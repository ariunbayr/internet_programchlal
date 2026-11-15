
"use client";

import { useState } from "react";
import BookCard from "./BookCard";
import SearchBox from "./SearchBox";
import { books as allBooks } from "../data/book";

type Book = (typeof allBooks)[number];

export default function BooksList({
  books,
}: {
  books: Book[];
}) {
  const [search, setSearch] = useState("");

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <SearchBox
        search={search}
        onSearchChange={setSearch}
      />

      <p>Олдсон ном: {filteredBooks.length}</p>

      {filteredBooks.length > 0 ? (
        <div className="grid">
          {filteredBooks.map((b) => (
            <BookCard
              key={b.id}
              title={b.title}
              author={b.author}
              price={b.price}
              category={b.category}
              color={b.color}
              initialLikes={b.id * 2}
            />
          ))}
        </div>
      ) : (
        <p>Ном олдсонгүй.</p>
      )}
    </>
  );
}
