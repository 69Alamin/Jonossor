import { PublicNavbar } from "./PublicNavbar";
export function PublicLayout({ children }) {
  return (
    <>
      <PublicNavbar />
      <main className="public-main">{children}</main>
    </>
  );
}
