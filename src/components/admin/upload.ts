export type UploadedImage = { id: string; src: string; width: number; height: number; alt: string };

/** Admin yükleme uç noktasına görsel gönderir. Hata durumunda okunur bir mesajla fırlatır. */
export async function uploadImage(file: File, alt = ""): Promise<UploadedImage> {
  const fd = new FormData();
  fd.append("file", file);
  fd.append("alt", alt);
  const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
  const json = (await res.json().catch(() => ({}))) as Partial<UploadedImage> & { error?: string };
  if (!res.ok || !json.src) throw new Error(json.error || "Yükleme başarısız oldu.");
  return json as UploadedImage;
}
