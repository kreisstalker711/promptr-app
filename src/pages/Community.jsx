import { useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { auth, db } from "../firebase";
import {
  addDoc,
  collection,
  doc,
  increment,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";

function formatTimestamp(createdAt) {
  if (!createdAt) {
    return "Just now";
  }

  const date = typeof createdAt?.toDate === "function" ? createdAt.toDate() : new Date(createdAt);
  if (Number.isNaN(date.getTime())) {
    return "Just now";
  }

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function CommunityPage({ app }) {
  const [postText, setPostText] = useState("");
  const [posts, setPosts] = useState([]);
  const [isPosting, setIsPosting] = useState(false);
  const [loadingPosts, setLoadingPosts] = useState(true);
  const [likedPostIds, setLikedPostIds] = useState(() => JSON.parse(localStorage.getItem("communityLikedPosts") || "[]"));

  useEffect(() => {
    const postsQuery = query(collection(db, "posts"), orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(
      postsQuery,
      (snapshot) => {
        const data = snapshot.docs.map((post) => ({
          id: post.id,
          ...post.data(),
        }));
        setPosts(data);
        setLoadingPosts(false);
      },
      () => {
        setLoadingPosts(false);
        app.showToast("Unable to load community posts right now.");
      },
    );

    return () => unsubscribe();
  }, [app]);

  useEffect(() => {
    localStorage.setItem("communityLikedPosts", JSON.stringify(likedPostIds));
  }, [likedPostIds]);

  const canPost = useMemo(() => app.user.isLoggedIn && postText.trim().length > 0 && !isPosting, [app.user.isLoggedIn, isPosting, postText]);

  const createPost = async (text) => {
    await addDoc(collection(db, "posts"), {
      prompt: text,
      username: auth.currentUser?.email || app.user.email || "Anonymous",
      userId: auth.currentUser?.uid || null,
      createdAt: serverTimestamp(),
      likes: 0,
    });
  };

  const handlePost = async () => {
    const text = postText.trim();
    if (!app.user.isLoggedIn) {
      app.showToast("Login required");
      return;
    }

    if (!text || isPosting) {
      return;
    }

    setIsPosting(true);
    try {
      await createPost(text);
      setPostText("");
      app.showToast("Prompt posted to the community.");
    } catch {
      app.showToast("Unable to post right now. Please try again.");
    } finally {
      setIsPosting(false);
    }
  };

  const likePost = async (id) => {
    if (likedPostIds.includes(id)) {
      return;
    }

    try {
      const ref = doc(db, "posts", id);
      await updateDoc(ref, {
        likes: increment(1),
      });
      setLikedPostIds((current) => [...current, id]);
    } catch {
      app.showToast("Unable to like this post right now.");
    }
  };

  return (
    <div className="page-shell">
      <Navbar app={app} />
      <div className="container">
        <Sidebar app={app} activePath="/community" />
        <main className="main-content">
          <h1 className="page-title">Community</h1>

          <section className="template-card community-compose-card">
            <div className="template-card-header">
              <div>
                <h3 className="template-card-title">Share a prompt</h3>
                <p className="template-card-desc">
                  Post useful prompts for the rest of the community.
                </p>
              </div>
            </div>

            <div className="template-card-body">
              <textarea
                className="search-input community-textarea"
                placeholder={app.user.isLoggedIn ? "Write your prompt here..." : "Login required to post"}
                rows={5}
                value={postText}
                onChange={(event) => setPostText(event.target.value)}
                disabled={!app.user.isLoggedIn || isPosting}
              />
            </div>

            <div className="template-card-footer">
              <span className="template-category">{app.user.isLoggedIn ? app.user.email : "Login required"}</span>
              <button className="primary-btn" onClick={handlePost} disabled={!canPost}>
                {isPosting ? "Posting..." : "Post"}
              </button>
            </div>
          </section>

          <div className="templates-grid">
            {loadingPosts ? (
              <article className="template-card">
                <div className="template-card-body">
                  <p className="template-card-desc">Loading community feed...</p>
                </div>
              </article>
            ) : null}

            {!loadingPosts && posts.length === 0 ? (
              <article className="template-card">
                <div className="template-card-body">
                  <p className="template-card-desc">No prompts yet. Be the first to share one.</p>
                </div>
              </article>
            ) : null}

            {posts.map((post) => {
              const isLiked = likedPostIds.includes(post.id);

              return (
                <article key={post.id} className="template-card community-post-card">
                  <div className="template-card-header">
                    <div>
                      <h3 className="template-card-title">{post.username || "Anonymous"}</h3>
                      <p className="template-card-desc">{formatTimestamp(post.createdAt)}</p>
                    </div>
                  </div>

                  <div className="template-card-body">
                    <p className="template-preview">{post.prompt}</p>
                  </div>

                  <div className="template-card-footer">
                    <span className="template-category">{post.likes || 0} likes</span>
                    <button className={`icon-btn${isLiked ? " active" : ""}`} onClick={() => likePost(post.id)} disabled={isLiked}>
                      {isLiked ? "❤️ Liked" : "❤️ Like"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
}

export default CommunityPage;
