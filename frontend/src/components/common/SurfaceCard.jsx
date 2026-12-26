export function SurfaceCard({ children, className = "" }) {
  return <section className={"panel " + className}>{children}</section>;
}
