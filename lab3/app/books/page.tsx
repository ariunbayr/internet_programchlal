
import { books } from "../../data/book";
import BooksList from "../../components/BooksList";

export const metadata = {
  title: "Номнууд | BookMart",
};

export default function BooksPage() {
  return (
    <section>
      <h1>Бүх номнууд</h1>
      <BooksList books={books} />
    </section>
  );
}
