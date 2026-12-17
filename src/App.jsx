function Header() {
  return (
    <header style={styles.header}>
      <h1>My App</h1>
    </header>
  );
}

function Sidebar() {
  return (
    <nav style={styles.sidebar}>
      <ul>
        <li>Home</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
    </nav>
  );
}

function Main() {
  return (
    <main style={styles.main}>
      <h2>Welcome!</h2>
      <p>This is the main content area.</p>
    </main>
  );
}

export default function App() {
  return (
    <div style={styles.wrapper}>
      <Header />
      <div style={styles.body}>
        <Sidebar />
        <Main />
      </div>
    </div>
  );
}

const styles = {
  wrapper: { display: "flex", flexDirection: "column", height: "100vh", fontFamily: "sans-serif" },
  header: { background: "#282c34", color: "#fff", padding: "16px 24px" },
  body: { display: "flex", flex: 1, overflow: "hidden" },
  sidebar: { width: "200px", background: "#f0f0f0", padding: "16px", listStyle: "none" },
  main: { flex: 1, padding: "24px" },
};
