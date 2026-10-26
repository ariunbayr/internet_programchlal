import Link from "next/link";
import { books } from "../data/book";
import BookCard from "../components/BookCard";

export default function Home() {
  const featured = books.slice(0, 3);
  return (
    <>
      <section className="hero">
        <h1>Дараагийн номоо эндээс ол.</h1>
        <p>Уран зохиол, түүх, програмчлалын сонгомол номнууд.</p>
        <Link href="/books" className="btn">Номнууд үзэх</Link>
      </section>

      <section>
        <h2>Онцлох номнууд</h2>
        <div className="grid">
          {featured.map((b) => (
            <BookCard
              key={b.id}
              title={b.title}
              author={b.author}
              price={b.price}
              category={b.category}
              color={b.color}
            />
          ))}
        </div>
      </section>
    </>
  );
}