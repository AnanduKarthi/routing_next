import Image from "next/image";
import Link from "next/link";

export default function NewsList({ news }) {
  return (
    <ul className="news-list">
      {news.map((news) => (
        <li key={news.id}>
          <Link href={`/news/${news.slug}`}>
            <Image
              alt={news.title}
              src={`/images/news/${news.image}`}
              width={120}
              height={40}
            />
            <span>{news.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
