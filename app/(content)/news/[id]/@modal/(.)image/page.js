import ModelBackDrop from "@/components/model-backDrop";
import { getNewsItem } from "@/lib/news";
import { notFound } from "next/navigation";

export default async function InterceptedImagePage({ params }) {
  const pageSlug = params.id;
  const newsItem = await getNewsItem(pageSlug);
  if (!newsItem) notFound();

  return (
    <>
      <ModelBackDrop />
      <dialog className="modal" open>
        <div className="fullscreen-image">
          <img src={`/images/news/${newsItem.image}`} alt="News Image" />
        </div>
      </dialog>
    </>
  );
}
