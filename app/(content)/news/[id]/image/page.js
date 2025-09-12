import { getNewsItem } from "@/lib/news";
import { notFound } from "next/navigation";

export default async function ImagePage({ params }) {
  const pageSlug = params.id;
  const newsItem = await getNewsItem(pageSlug);
  if (!newsItem) notFound();

  return (
    <div className="fullscreen-image">
      <img src={`/images/news/${newsItem.image}`} alt="News Image" />
    </div>
  );
}
