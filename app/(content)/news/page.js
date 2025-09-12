import NewsList from "@/components/news-list";
import { getAllNews } from "@/lib/news";

export default async function NewsPage() {
  const news = await getAllNews();

  return (
    <>
      <n1>news page</n1>
      <NewsList news={news} />
    </>
  );
}
