import LikeButton from "./LikeButton";

type BookCardProps = {
  title: string;
  author: string;
  price: number;
  category: string;
  color: string;
  initialLikes?: number;
};

export default function BookCard({
  title,
  author,
  price,
  category,
  color,
  initialLikes = 0,
}: BookCardProps) {
  return (
    <article className="card">
      <div className="cover" style={{ background: color }}>{title}</div>
      <h3>{title}</h3>
      <p className="muted">{author} · {category}</p>
      <p className="price">{price.toLocaleString()}₮</p>
      <LikeButton initialLikes={initialLikes} />
    </article>
  );
}