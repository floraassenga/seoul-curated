"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { ProfitRecord, InventoryItem } from "../types";
import Card from "../components/Card";

export default function Analytics({
  profits,
  items,
}: {
  profits: ProfitRecord[];
  items: InventoryItem[];
}) {
  const formatTZS = (amount: number | string | undefined | null) => {
    const numericAmount = Number(amount ?? 0);

    return `TZS ${new Intl.NumberFormat("en-TZ", {
      maximumFractionDigits: 0,
    }).format(Number.isFinite(numericAmount) ? numericAmount : 0)}`;
  };

  const totalRevenue = profits.reduce(
    (sum, item) => sum + item.sellingPrice * item.quantitySold,
    0
  );

  const totalProfit = profits.reduce((sum, item) => sum + item.profit, 0);

  const totalUnitsSold = profits.reduce(
    (sum, item) => sum + item.quantitySold,
    0
  );

  const totalProducts = items.length;
  const outOfStockCount = items.filter((item) => item.quantity === 0).length;
  const lowStockCount = items.filter(
    (item) => item.quantity > 0 && item.quantity < 2
  ).length;

  const averageProfitMargin =
    totalRevenue > 0 ? (totalProfit / totalRevenue) * 100 : 0;

  const salesCount = profits.length;

  const dailyProfitMap = profits.reduce<Record<string, number>>((acc, item) => {
    const day = new Date(item.date).toLocaleDateString("en-GB");
    acc[day] = (acc[day] || 0) + item.profit;
    return acc;
  }, {});

  const profitTrendData = Object.entries(dailyProfitMap).map(
    ([date, profit]) => ({
      date,
      profit,
    })
  );

  const brandProfitMap = profits.reduce<Record<string, number>>((acc, item) => {
    const brand = item.brand || "Unknown";
    acc[brand] = (acc[brand] || 0) + item.profit;
    return acc;
  }, {});

  const topBrandsData = Object.entries(brandProfitMap)
    .map(([brand, profit]) => ({
      brand,
      profit,
    }))
    .sort((a, b) => b.profit - a.profit)
    .slice(0, 5);

  const categorySalesMap = profits.reduce<Record<string, number>>((acc, item) => {
    const category = item.category || "Other";
    acc[category] = (acc[category] || 0) + item.quantitySold;
    return acc;
  }, {});

  const categoryData = Object.entries(categorySalesMap).map(([name, value]) => ({
    name,
    value,
  }));

  const pieColors = [
    "#f7a89a",
    "#fdecef",
    "#eef7fb",
    "#fff5df",
    "#fbeeea",
    "#dfeffd",
  ];

  return (
    <div>
      <h1
        style={{
          marginBottom: 6,
          fontSize: 34,
          color: "#f08a5d",
          fontWeight: 800,
          letterSpacing: 0.5,
          fontFamily: '"Trebuchet MS", "Comic Sans MS", cursive',
        }}
      >
        Analytics
      </h1>

      <p
        style={{
          color: "#8a6f66",
          marginBottom: 18,
          fontSize: 16,
        }}
      >
        Track your inventory performance and sales
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 12,
          marginBottom: 16,
        }}
      >
        <MetricCard
          title="Total Revenue"
          value={formatTZS(totalRevenue)}
          background="#fdecef"
        />
        <MetricCard
          title="Total Profit"
          value={formatTZS(totalProfit)}
          background="#fbeeea"
        />
        <MetricCard
          title="Out of Stock"
          value={String(outOfStockCount)}
          background="#fff5df"
        />
        <MetricCard
          title="Low Stock Alert"
          value={String(lowStockCount)}
          background="#eef7fb"
        />
      </div>

      <Card background="#ffffff">
        <h3 style={sectionTitleStyle}>Profit Trend</h3>
        <div style={{ width: "100%", height: 240 }}>
          <ResponsiveContainer>
            <LineChart data={profitTrendData}>
              <CartesianGrid stroke="#f1e7e2" strokeDasharray="3 3" />
              <XAxis dataKey="date" tick={{ fill: "#7d6b64", fontSize: 12 }} />
              <YAxis
                tick={{ fill: "#7d6b64", fontSize: 12 }}
                tickFormatter={(value) => formatTZS(value)}
              />
              <Tooltip
                formatter={(value) => [formatTZS(value as number | string), "Profit"]}
                contentStyle={{
                  borderRadius: 16,
                  border: "1px solid #f1e7e2",
                  background: "#fffdfc",
                }}
              />
              <Line
                type="monotone"
                dataKey="profit"
                stroke="#f7a89a"
                strokeWidth={3}
                dot={{ r: 4, fill: "#f7a89a" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card background="#ffffff">
        <h3 style={sectionTitleStyle}>Top Brands by Profit</h3>
        <div style={{ width: "100%", height: 260 }}>
          <ResponsiveContainer>
            <BarChart data={topBrandsData} layout="vertical" margin={{ left: 20 }}>
              <CartesianGrid stroke="#f1e7e2" strokeDasharray="3 3" />
              <XAxis
                type="number"
                tick={{ fill: "#7d6b64", fontSize: 12 }}
                tickFormatter={(value) => formatTZS(value)}
              />
              <YAxis
                dataKey="brand"
                type="category"
                tick={{ fill: "#7d6b64", fontSize: 12 }}
                width={90}
              />
              <Tooltip
                formatter={(value) => [formatTZS(value as number | string), "Profit"]}
                contentStyle={{
                  borderRadius: 16,
                  border: "1px solid #f1e7e2",
                  background: "#fffdfc",
                }}
              />
              <Bar dataKey="profit" fill="#f7a89a" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 12,
          marginTop: 16,
        }}
      >
        <Card background="#fff8f6">
          <h3 style={sectionTitleStyle}>Sales Count</h3>
          <div
            style={{
              height: 180,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                fontSize: 42,
                fontWeight: 800,
                color: "#f08a5d",
              }}
            >
              {salesCount}
            </div>
            <p style={{ margin: "8px 0 0 0", color: "#7d6b64" }}>
              Transactions
            </p>
          </div>
        </Card>

        <Card background="#fff8f6">
          <h3 style={sectionTitleStyle}>Category Mix</h3>
          <div style={{ width: "100%", height: 180 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={40}
                  outerRadius={70}
                  paddingAngle={3}
                >
                  {categoryData.map((_, index) => (
                    <Cell key={index} fill={pieColors[index % pieColors.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value, name) => [String(value), String(name)]}
                  contentStyle={{
                    borderRadius: 16,
                    border: "1px solid #f1e7e2",
                    background: "#fffdfc",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div
        style={{
          display: "grid",
          gap: 12,
          marginTop: 16,
        }}
      >
        <Card background="#fff8fb">
          <h3 style={sectionTitleStyle}>Analytics Summary</h3>
          <p style={summaryTextStyle}>
            Your shop has generated <strong>{formatTZS(totalRevenue)}</strong> in
            revenue and <strong>{formatTZS(totalProfit)}</strong> in profit so far.
          </p>
          <p style={summaryTextStyle}>
            You have <strong>{totalProducts}</strong> listed product
            {totalProducts === 1 ? "" : "s"}, with <strong>{outOfStockCount}</strong>{" "}
            out of stock and <strong>{lowStockCount}</strong> low stock alert
            {lowStockCount === 1 ? "" : "s"}.
          </p>
          <p style={summaryTextStyle}>
            The average profit margin is{" "}
            <strong>{averageProfitMargin.toFixed(1)}%</strong>, with{" "}
            <strong>{totalUnitsSold}</strong> total units sold across all products.
          </p>
        </Card>
      </div>
    </div>
  );
}

function MetricCard({
  title,
  value,
  background,
}: {
  title: string;
  value: string;
  background: string;
}) {
  return (
    <div
      style={{
        background,
        borderRadius: 24,
        padding: 16,
        boxShadow: "0 8px 24px rgba(0,0,0,0.05)",
      }}
    >
      <p
        style={{
          margin: 0,
          color: "#7d6b64",
          fontSize: 13,
          fontWeight: 500,
        }}
      >
        {title}
      </p>
      <h2
        style={{
          margin: "10px 0 0 0",
          color: "#2b1c18",
          fontSize: 24,
          fontWeight: 800,
          lineHeight: 1.2,
          letterSpacing: 0.2,
        }}
      >
        {value}
      </h2>
    </div>
  );
}

const sectionTitleStyle: React.CSSProperties = {
  marginTop: 0,
  marginBottom: 14,
  color: "#2b1c18",
  fontSize: 22,
  fontWeight: 700,
};

const summaryTextStyle: React.CSSProperties = {
  margin: "0 0 10px 0",
  color: "#6f5951",
  lineHeight: 1.6,
  fontSize: 14,
};