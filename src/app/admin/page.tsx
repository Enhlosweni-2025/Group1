"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Testimonial = {
  _id: string;
  name: string;
  role: string | null;
  message: string;
  approved: boolean;
};

type Post = {
  _id: string;
  title: string;
  slug: string;
  published: boolean;
};

export default function AdminDashboard() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  async function loadData() {
    setLoading(true);
    const [tRes, pRes] = await Promise.all([
      fetch("/api/admin/testimonials"),
      fetch("/api/admin/posts"),
    ]);
    const tData = await tRes.json();
    const pData = await pRes.json();
    setTestimonials(tData.testimonials ?? []);
    setPosts(pData.posts ?? []);
    setLoading(false);
  }

  useEffect(() => {
    loadData();
  }, []);

  async function toggleTestimonial(id: string, approved: boolean) {
    await fetch(`/api/admin/testimonials?id=${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ approved }),
    });
    loadData();
  }

  async function deleteTestimonial(id: string) {
    await fetch(`/api/admin/testimonials?id=${id}`, { method: "DELETE" });
    loadData();
  }

  async function togglePost(id: string, published: boolean) {
    await fetch(`/api/admin/posts?id=${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ published }),
    });
    loadData();
  }

  async function deletePost(id: string) {
    await fetch(`/api/admin/posts?id=${id}`, { method: "DELETE" });
    loadData();
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  }

  if (loading) {
    return (
      <p className="mx-auto max-w-4xl px-5 py-16 text-sm text-charcoal/50">
        Loading.
      </p>
    );
  }

  return (
    <section className="mx-auto max-w-4xl px-5 py-16">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl font-semibold text-ink">
          Admin dashboard
        </h1>
        <button
          onClick={handleLogout}
          className="rounded-full border border-sage px-4 py-2 text-sm font-medium text-charcoal hover:bg-sage/40"
        >
          Log out
        </button>
      </div>

      <div className="mt-10">
        <h2 className="font-display text-xl font-semibold text-ink">
          Testimonials
        </h2>
        <div className="mt-4 space-y-3">
          {testimonials.length === 0 && (
            <p className="text-sm text-charcoal/50">No testimonials yet.</p>
          )}
          {testimonials.map((t) => (
            <div key={t._id} className="rounded-xl border border-sage p-4">
              <p className="text-sm text-charcoal/80">
                &ldquo;{t.message}&rdquo;
              </p>
              <p className="mt-1 text-sm font-semibold text-ink">
                {t.name}
                {t.role ? `, ${t.role}` : ""}
              </p>
              <p className="mt-1 text-xs text-charcoal/50">
                {t.approved ? "Approved, visible on site" : "Pending approval"}
              </p>
              <div className="mt-3 flex gap-3">
                {!t.approved && (
                  <button
                    onClick={() => toggleTestimonial(t._id, true)}
                    className="rounded-full bg-ink px-4 py-1.5 text-xs font-semibold text-paper hover:bg-petal"
                  >
                    Approve
                  </button>
                )}
                {t.approved && (
                  <button
                    onClick={() => toggleTestimonial(t._id, false)}
                    className="rounded-full border border-sage px-4 py-1.5 text-xs font-semibold text-charcoal hover:bg-sage/40"
                  >
                    Unapprove
                  </button>
                )}
                <button
                  onClick={() => deleteTestimonial(t._id)}
                  className="rounded-full border border-petal px-4 py-1.5 text-xs font-semibold text-petal hover:bg-petal/10"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-14">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold text-ink">
            Blog posts
          </h2>
          <a
            href="/blog/new"
            className="text-sm font-semibold text-ink underline decoration-petal decoration-2 underline-offset-4"
          >
            Write new post
          </a>
        </div>
        <div className="mt-4 space-y-3">
          {posts.length === 0 && (
            <p className="text-sm text-charcoal/50">No posts yet.</p>
          )}
          {posts.map((p) => (
            <div key={p._id} className="rounded-xl border border-sage p-4">
              <p className="text-sm font-semibold text-ink">{p.title}</p>
              <p className="mt-1 text-xs text-charcoal/50">
                {p.published ? "Published, visible on site" : "Unpublished"}
              </p>
              <div className="mt-3 flex gap-3">
                {!p.published && (
                  <button
                    onClick={() => togglePost(p._id, true)}
                    className="rounded-full bg-ink px-4 py-1.5 text-xs font-semibold text-paper hover:bg-petal"
                  >
                    Publish
                  </button>
                )}
                {p.published && (
                  <button
                    onClick={() => togglePost(p._id, false)}
                    className="rounded-full border border-sage px-4 py-1.5 text-xs font-semibold text-charcoal hover:bg-sage/40"
                  >
                    Unpublish
                  </button>
                )}
                <button
                  onClick={() => deletePost(p._id)}
                  className="rounded-full border border-petal px-4 py-1.5 text-xs font-semibold text-petal hover:bg-petal/10"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
