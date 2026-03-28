export default function Card({
  children,
  background = "#ffffff",
}: {
  children: React.ReactNode;
  background?: string;
}) {
  return (
    <div
      style={{
        background,
        borderRadius: 24,
        padding: 16,
        marginBottom: 16,
        boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
      }}
    >
      {children}
    </div>
  );
}