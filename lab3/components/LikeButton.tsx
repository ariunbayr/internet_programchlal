"use client";

import { useState } from "react";

type LikeButtonProps = {
  initialLikes?: number;
};

export default function LikeButton({ initialLikes = 0 }: LikeButtonProps) {
  const [likes, setLikes] = useState(initialLikes);

  function handleLike() {
    setLikes((current) => current + 1);
  }

  return (
    <button className="like-btn" onClick={handleLike}>
      ❤️ Like ({likes})
    </button>
  );
}