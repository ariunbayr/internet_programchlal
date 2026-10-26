import { books } from "../../data/book";
import BookCard from "../../components/BookCard";

export const metadata = { title: "Номнууд | BookMart" };

export default function BooksPage() {
  return (
    <section>
      <h1>Бүх номнууд</h1>
      <div className="grid">
        {books.map((b) => (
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
    </section>
  );
}