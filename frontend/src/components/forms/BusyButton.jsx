import { Button, Spinner } from "react-bootstrap";

export function BusyButton({ busy, children, variant = "primary" }) {
  return (
    <Button type="submit" variant={variant} disabled={busy}>
      {busy && <Spinner size="sm" className="me-2" />}
      {children}
    </Button>
  );
}
