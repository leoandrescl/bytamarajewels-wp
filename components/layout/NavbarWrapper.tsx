import { getShopData } from "@/lib/shopify";
import { Navbar } from "./navbar";

import { AnnouncementBar } from './announcement-bar';

export async function NavbarWrapper() {
  const shopData = await getShopData();
  return (
    <>
      <AnnouncementBar />
      <Navbar shop={shopData} />
    </>
  );
}
