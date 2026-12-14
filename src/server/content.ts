import "server-only";
import { services } from "@/content/services";
import { districts } from "@/content/regions";

/** Statik içerik erişimi (teklif formu, admin teklif listesi, asistan için ortak). */
export async function listServices() {
  return services;
}
export async function listDistricts() {
  return districts;
}
