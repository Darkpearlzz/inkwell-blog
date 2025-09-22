import Link from "next/link";

type Props = {
  title: string;
  authorName: string;
  publicationDate: string;
  summary: string;
};

export default function PostPreviewCard({
  title,
  authorName,
  publicationDate,
  summary,
}: Props) {
  return (
    <Link href="#">
      <div className="border p-4 rounded hover:shadow-lg transition">
        <h2 className="text-xl font-bold">{title}</h2>
        <p className="text-gray-600 text-sm">
          {authorName} • {publicationDate}
        </p>
        <p className="mt-2">{summary}</p>
      </div>
    </Link>
  );
}
