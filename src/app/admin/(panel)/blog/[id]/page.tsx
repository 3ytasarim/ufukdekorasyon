import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Trash2 } from "lucide-react";
import { z } from "zod";
import { PostEditor } from "@/components/admin/post-editor";
import { ConfirmButton } from "@/components/admin/confirm-button";
import { requireUser } from "@/lib/auth/session";
import { deletePost } from "../actions";
import { editorOptions, loadPost } from "../data";

export const metadata = { title: "Yazıyı düzenle" };

export default async function EditPostPage({ params, searchParams }: PageProps<"/admin/blog/[id]">) {
  await requireUser(["admin", "editor"]);
  const { id } = await params;
  if (!z.string().uuid().safeParse(id).success) notFound();
  const [post, opts] = await Promise.all([loadPost(id), editorOptions()]);
  if (!post) notFound();
  const sp = await searchParams;
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Link href="/admin/blog" className="inline-flex min-h-10 items-center gap-1.5 text-sm text-muted hover:text-foreground"><ArrowLeft aria-hidden="true" className="size-4" /> Blog yazıları</Link>
          <h1 className="mt-2 font-display text-2xl font-bold">Yazıyı düzenle</h1>
        </div>
        <form action={deletePost}>
          <input type="hidden" name="id" value={post.id} />
          <ConfirmButton message={`“${post.title}” kalıcı olarak silinsin mi? Bu işlem geri alınamaz.`} className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-border bg-surface px-3 text-sm font-medium text-red-700 hover:bg-red-50 dark:text-red-300 dark:hover:bg-red-950/40">
            <Trash2 aria-hidden="true" className="size-4" /> Sil
          </ConfirmButton>
        </form>
      </div>
      <div className="mt-6">
        <PostEditor key={post.id} {...opts} value={post} justSaved={sp.kaydedildi === "1"} />
      </div>
    </>
  );
}
