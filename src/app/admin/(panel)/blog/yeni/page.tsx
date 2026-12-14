import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PostEditor } from "@/components/admin/post-editor";
import { requireUser } from "@/lib/auth/session";
import { editorOptions } from "../data";

export const metadata = { title: "Yeni blog yazısı" };

export default async function NewPostPage() {
  const user = await requireUser(["admin", "editor"]);
  const opts = await editorOptions();
  return (
    <>
      <Link href="/admin/blog" className="inline-flex min-h-10 items-center gap-1.5 text-sm text-muted hover:text-foreground"><ArrowLeft aria-hidden="true" className="size-4" /> Blog yazıları</Link>
      <h1 className="mb-6 mt-2 font-display text-2xl font-bold">Yeni yazı</h1>
      <PostEditor
        {...opts}
        value={{ title: "", slug: "", excerpt: "", bodyHtml: "", categoryId: "", cover: null, coverAlt: "", authorName: user.name, tags: [], keywords: [], focusKeyword: "", seoTitle: "", seoDescription: "", canonicalUrl: "", noindex: false, relatedServices: [], status: "draft", publishedAt: "" }}
      />
    </>
  );
}
