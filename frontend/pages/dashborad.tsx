import { useEffect, useState } from "react";

export default function Dashboard() {
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    // Fetch user's posts with auth token
    // Example: fetch('/api/posts/mine', { headers: { Authorization: `Bearer ${token}` } })
  }, []);
  return (
    <main className="max-w-2xl mx-auto py-8">
      <h1 className="text-2xl font-bold mb-4">Your Posts</h1>
      {/* Map posts here */}
    </main>
  );
}
