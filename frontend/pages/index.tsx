import PostPreviewCard from "../components/PostPreviewCard";

const posts = [
  {
    title: "Welcome to Inkwell",
    authorName: "Admin",
    publicationDate: "September 19, 2025",
    summary: "This is your first post! Edit or delete it, then start blogging.",
  },
];

export default function Home() {
  return (
    <main className="max-w-2xl mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">Inkwell Blog</h1>
      <div className="space-y-4">
        {posts.map((post, idx) => (
          <PostPreviewCard key={idx} {...post} />
        ))}
      </div>
    </main>
  );
}
