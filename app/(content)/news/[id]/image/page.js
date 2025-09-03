import { DUMMY_NEWS } from "@/dummy-news";
import { notFound } from "next/navigation";

export default function ImagePage({ params }) {
  const pageSlug = params.id;
  const newsItem = DUMMY_NEWS.find((news) => news.slug === pageSlug);
  if (!newsItem) notFound();

  return (
    <div className="fullscreen-image">
      <img src={`/images/news/${newsItem.image}`} alt="News Image" />
    </div>
  );
}
