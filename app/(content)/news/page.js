import { DUMMY_NEWS } from "@/dummy-news";

import NewsList from "@/components/news-list";

export default function NewsPage() {
  return (
    <>
      <n1>news page</n1>
      <NewsList news={DUMMY_NEWS} />{" "}
    </>
  );
}
