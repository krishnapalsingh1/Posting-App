import React, { useEffect, useState } from "react";
import appwriteService from "../appwrite/config";
import { Container, PostCard } from "../components";

function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    appwriteService.getPosts().then((posts) => {
      if (posts) {
        setPosts(posts.documents);
      }
    });
  }, []);

  if (posts.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black flex items-center justify-center px-4">
        <Container>
          <div className="max-w-2xl mx-auto text-center bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl p-10">
            <h1 className="text-4xl font-bold text-white mb-4">
              Welcome to MegaBlog
            </h1>

            <p className="text-gray-300 text-lg mb-8">
              Sign in to explore amazing blogs, share your ideas, and connect
              with the community.
            </p>

            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-500/20 mb-6">
              <span className="text-4xl">📝</span>
            </div>

            <h2 className="text-2xl font-semibold text-white">
              Login to Read Posts
            </h2>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-slate-900 py-10">
      <Container>
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            Latest Posts
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Discover the latest blogs from our community.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {posts.map((post) => (
            <div
              key={post.$id}
              className="transform transition duration-300 hover:-translate-y-2 hover:scale-105"
            >
              <PostCard {...post} />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}

export default Home;