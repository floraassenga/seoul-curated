import { Tab } from "../types";

export default function BottomNav({
  tab,
  setTab,
}: {
  tab: Tab;
  setTab: (tab: Tab) => void;
}) {
  const items: { key: Tab; label: string; icon: string }[] = [
    { key: "dashboard", label: "Home", icon: "🏠" },
    { key: "inventory", label: "Inventory", icon: "🧴" },
    { key: "analytics", label: "Analytics", icon: "📊" },
  ];

  return (
    <div
      style={{
        position: "sticky",
        bottom: 16,
        background: "#ffffff",
        borderRadius: 24,
        display: "flex",
        justifyContent: "space-around",
        padding: "12px 8px",
        boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
        marginTop: 20,
      }}
    >
      {items.map((item) => {
        const active = tab === item.key;

        return (
          <button
            key={item.key}
            onClick={() => setTab(item.key)}
            style={{
              background: active ? "#fff4df" : "transparent",
              border: "none",
              borderRadius: 18,
              padding: "10px 18px",
              textAlign: "center",
              color: active ? "#111" : "#888",
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            <div style={{ fontSize: 18 }}>{item.icon}</div>
            <div style={{ fontSize: 11, marginTop: 4 }}>{item.label}</div>
          </button>
        );
      })}
    </div>
  );
}