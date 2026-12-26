export function AlertMessage({ children, success = false }) {
  return (
    <div
      className={"alert " + (success ? "alert-success" : "alert-danger")}
      role={success ? "status" : "alert"}
    >
      {children}
    </div>
  );
}
