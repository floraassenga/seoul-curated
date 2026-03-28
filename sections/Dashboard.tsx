import Card from "../components/Card";
import { ProfitRecord, InventoryItem } from "../types";
import { motion } from "framer-motion";

export default function Dashboard({
  profits,
  items,
}: {
  profits: ProfitRecord[];
  items: InventoryItem[];
}) {
  const outOfStockItems = items.filter((item) => item.quantity === 0);
  const lowStockAlertItems = items.filter(
    (item) => item.quantity > 0 && item.quantity < 2
  );

  const totalBrands = new Set(
    items.map((item) => (item.brand ?? "").trim()).filter(Boolean)
  ).size;

  const latestSale = profits.length > 0 ? profits[profits.length - 1] : null;

  const bestSellers = Object.values(
    profits.reduce((acc, sale) => {
      const key = `${sale.name}-${sale.brand}-${sale.category}`;

      if (!acc[key]) {
        acc[key] = {
          name: sale.name,
          brand: sale.brand,
          category: sale.category,
          quantitySold: 0,
        };
      }

      acc[key].quantitySold += sale.quantitySold;
      return acc;
    }, {} as Record<
      string,
      {
        name: string;
        brand: string;
        category: string;
        quantitySold: number;
      }
    >)
  )
    .sort((a, b) => b.quantitySold - a.quantitySold)
    .slice(0, 3);

  return (
    <div>
      <motion.h1
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        style={{
          marginBottom: 6,
          fontSize: 34,
          color: "#f08a5d",
          fontWeight: 800,
          letterSpacing: 0.5,
          fontFamily: '"Trebuchet MS", "Comic Sans MS", cursive',
        }}
      >
        SeoulCurated
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.05 }}
        style={{
          color: "#8a6f66",
          marginBottom: 18,
          fontSize: 16,
        }}
      >
        Soft, simple skincare inventory
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.1 }}
        style={{ marginBottom: 18 }}
      >
        <div
          style={{
            width: "100%",
            minHeight: 240,
            borderRadius: 30,
            padding: 24,
            background:
              "linear-gradient(135deg, #fff8f6 0%, #fff1ea 55%, #fbeeea 100%)",
            boxShadow: "0 16px 36px rgba(0,0,0,0.06)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            style={{
              position: "absolute",
              right: 22,
              top: 24,
              fontSize: 68,
              opacity: 0.9,
            }}
          >
            🧴
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            style={{
              position: "absolute",
              right: 78,
              bottom: 28,
              fontSize: 42,
              opacity: 0.75,
            }}
          >
            ✨
          </motion.div>

          <p
            style={{
              margin: "0 0 10px 0",
              color: "#a16d5b",
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: 0.4,
            }}
          >
            WELCOME BACK
          </p>

          <h2
            style={{
              margin: "0 0 10px 0",
              color: "#2b1c18",
              fontSize: 32,
              lineHeight: 1.15,
              fontWeight: 800,
              maxWidth: 260,
            }}
          >
            Hildegard
          </h2>

          <p
            style={{
              margin: "0 0 18px 0",
              color: "#8a6f66",
              fontSize: 15,
              lineHeight: 1.6,
              maxWidth: 280,
            }}
          >
            Keep your skincare stock organised, beautiful, and ready for every
            sale.
          </p>

          <div
            style={{
              display: "flex",
              gap: 10,
              flexWrap: "wrap",
            }}
          >
            <div style={heroPillStyle("#f7a89a", "#2b1c18")}>Inventory ready</div>
            <div style={heroPillStyle("#eef7fb", "#38505a")}>
              {totalBrands} brands
            </div>
            <div style={heroPillStyle("#fff5df", "#6d5737")}>
              {bestSellers.length} top sellers
            </div>
          </div>
        </div>
      </motion.div>

      <div
        style={{
          display: "grid",
          gap: 14,
          marginBottom: 18,
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18 }}
        >
          <Card background="#fff8f6">
            <h3
              style={{
                marginTop: 0,
                marginBottom: 8,
                color: "#2b1c18",
                fontSize: 22,
                fontWeight: 700,
              }}
            >
              Stock reminder
            </h3>

            <div style={{ display: "grid", gap: 14 }}>
              <div>
                <p
                  style={{
                    margin: "0 0 8px 0",
                    color: "#8a6f66",
                    fontSize: 15,
                    lineHeight: 1.5,
                    fontWeight: 600,
                  }}
                >
                  Out of stock
                </p>

                <p
                  style={{
                    margin: 0,
                    color: "#8a6f66",
                    fontSize: 15,
                    lineHeight: 1.5,
                  }}
                >
                  {outOfStockItems.length === 0
                    ? "No items are out of stock right now."
                    : `${outOfStockItems.length} item${
                        outOfStockItems.length > 1 ? "s are" : " is"
                      } out of stock.`}
                </p>

                {outOfStockItems.length > 0 && (
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 8,
                      marginTop: 10,
                    }}
                  >
                    {outOfStockItems.slice(0, 4).map((item, index) => (
                      <span
                        key={`${item.name}-${index}`}
                        style={{
                          padding: "8px 12px",
                          borderRadius: 999,
                          background: "#fff1ea",
                          color: "#8a6f66",
                          fontSize: 13,
                          fontWeight: 600,
                        }}
                      >
                        {item.name}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <p
                  style={{
                    margin: "0 0 8px 0",
                    color: "#8a6f66",
                    fontSize: 15,
                    lineHeight: 1.5,
                    fontWeight: 600,
                  }}
                >
                  Low stock alert
                </p>

                <p
                  style={{
                    margin: 0,
                    color: "#8a6f66",
                    fontSize: 15,
                    lineHeight: 1.5,
                  }}
                >
                  {lowStockAlertItems.length === 0
                    ? "No items are running low right now."
                    : `${lowStockAlertItems.length} item${
                        lowStockAlertItems.length > 1 ? "s have" : " has"
                      } low stock.`}
                </p>

                {lowStockAlertItems.length > 0 && (
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 8,
                      marginTop: 10,
                    }}
                  >
                    {lowStockAlertItems.slice(0, 4).map((item, index) => (
                      <span
                        key={`${item.name}-${index}`}
                        style={{
                          padding: "8px 12px",
                          borderRadius: 999,
                          background: "#fff5df",
                          color: "#8a6f66",
                          fontSize: 13,
                          fontWeight: 600,
                        }}
                      >
                        {item.name} ({item.quantity} left)
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.24 }}
        >
          <Card background="#eef7fb">
            <h3
              style={{
                marginTop: 0,
                marginBottom: 12,
                color: "#1f3340",
                fontSize: 22,
                fontWeight: 700,
              }}
            >
              Best sellers
            </h3>

            {bestSellers.length === 0 ? (
              <p
                style={{
                  margin: 0,
                  color: "#556571",
                  fontSize: 15,
                }}
              >
                No sales yet, so your best sellers will show here later.
              </p>
            ) : (
              <div style={{ display: "grid", gap: 10 }}>
                {bestSellers.map((product, index) => (
                  <div
                    key={`${product.name}-${product.brand}-${index}`}
                    style={{
                      background: "#ffffffcc",
                      borderRadius: 18,
                      padding: "12px 14px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 12,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div
                        style={{
                          width: 42,
                          height: 42,
                          borderRadius: 14,
                          background:
                            index === 0
                              ? "#fdecef"
                              : index === 1
                              ? "#fff5df"
                              : "#fbeeea",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 20,
                        }}
                      >
                        {index === 0 ? "👑" : index === 1 ? "💖" : "✨"}
                      </div>

                      <div>
                        <p
                          style={{
                            margin: "0 0 4px 0",
                            color: "#2b1c18",
                            fontWeight: 700,
                            fontSize: 15,
                          }}
                        >
                          {product.name}
                        </p>
                        <p
                          style={{
                            margin: 0,
                            color: "#6f7f88",
                            fontSize: 13,
                          }}
                        >
                          {product.brand || "No brand"} • {product.category}
                        </p>
                      </div>
                    </div>

                    <div
                      style={{
                        minWidth: 64,
                        textAlign: "right",
                        color: "#1f3340",
                        fontWeight: 800,
                        fontSize: 15,
                      }}
                    >
                      {product.quantitySold}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.3 }}
        >
          <Card background="#fff1ea">
            <h3
              style={{
                marginTop: 0,
                marginBottom: 10,
                color: "#2b1c18",
                fontSize: 22,
                fontWeight: 700,
              }}
            >
              Store overview
            </h3>

            <div style={{ display: "grid", gap: 10 }}>
              <div style={overviewRowStyle}>
                <span style={overviewLabelStyle}>Brands in store</span>
                <strong style={overviewValueStyle}>{totalBrands}</strong>
              </div>

              <div style={overviewRowStyle}>
                <span style={overviewLabelStyle}>Products listed</span>
                <strong style={overviewValueStyle}>{items.length}</strong>
              </div>

              <div style={overviewRowStyle}>
                <span style={overviewLabelStyle}>Out of stock</span>
                <strong style={overviewValueStyle}>{outOfStockItems.length}</strong>
              </div>

              <div style={overviewRowStyle}>
                <span style={overviewLabelStyle}>Low stock alert</span>
                <strong style={overviewValueStyle}>
                  {lowStockAlertItems.length}
                </strong>
              </div>

              <div style={overviewRowStyle}>
                <span style={overviewLabelStyle}>Latest sale</span>
                <strong style={overviewValueStyle}>
                  {latestSale ? latestSale.name : "None yet"}
                </strong>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

const heroPillStyle = (
  background: string,
  color: string
): React.CSSProperties => ({
  padding: "10px 14px",
  borderRadius: 999,
  background,
  color,
  fontSize: 13,
  fontWeight: 700,
});

const overviewRowStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 12,
  background: "#ffffffaa",
  borderRadius: 16,
  padding: "12px 14px",
};

const overviewLabelStyle: React.CSSProperties = {
  color: "#8a6f66",
  fontSize: 14,
};

const overviewValueStyle: React.CSSProperties = {
  color: "#2b1c18",
  fontSize: 15,
};