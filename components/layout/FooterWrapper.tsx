import { getShopData, getCollections } from "@/lib/shopify";
import { Footer } from "./footer";

export async function FooterWrapper() {
  const [shopData, collections] = await Promise.all([
    getShopData(),
    getCollections('no-store'),
  ]);
  return <Footer shop={shopData} collections={collections} />;
}
