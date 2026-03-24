export default function Toast({ message, type = "success" }) {
  const styles = {
    success: {
      background: "rgba(20, 30, 20, 0.95)",
      border: "1px solid #2d5a2d",
      color: "#4ade80",
    },
    error: {
      background: "rgba(30, 20, 20, 0.95)",
      border: "1px solid #5a2d2d",
      color: "#f87171",
    },
    info: {
      background: "rgba(20, 20, 30, 0.95)",
      border: "1px solid var(--accent)",
      color: "var(--accent-hover)",
    },
  };

  const s = styles[type] ?? styles.success;

  return (
    <div
      className="toast-enter fixed bottom-6 left-1/2 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-sm font-medium shadow-2xl backdrop-blur-sm"
      style={{ ...s, minWidth: "200px" }}
    >
      <span className="shrink-0" style={{ fontSize: "0.9rem" }}>
        {type === "success" ? "✓" : type === "error" ? "✕" : "ℹ"}
      </span>
      {message}
    </div>
  );
}
