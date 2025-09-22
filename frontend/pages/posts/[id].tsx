import { useRouter } from "next/router";

export default function PostPage() {
  const router = useRouter();
  const { id } = router.query;

  // Fetch post by id here...

  return (
    <main className="max-w-2xl mx-auto py-8">
      <h1 className="text-2xl font-bold mb-4">Post Title</h1>
      <p className="text-gray-600 mb-2">By Author • Date</p>
      <div>
        <p>Post content goes here...</p>
      </div>
    </main>
  );
}
