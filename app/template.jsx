// Re-mounts on every navigation, so each page fades in smoothly.
export default function Template({ children }) {
  return <div className="page-transition">{children}</div>;
}
