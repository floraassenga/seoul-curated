"use client";

import { useState, useEffect } from "react";
import BottomNav from "../components/BottomNav";
import Dashboard from "../sections/Dashboard";
import Inventory from "../sections/Inventory";
import Analytics from "../sections/Analytics";
import { InventoryItem, ProfitRecord, Tab } from "../types";

export default function Home() {
  const [tab, setTab] = useState<Tab>("dashboard");
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [profits, setProfits] = useState<ProfitRecord[]>([]);

  useEffect(() => {
    const storedItems = localStorage.getItem("items");
    const storedProfits = localStorage.getItem("profits");

    if (storedItems) setItems(JSON.parse(storedItems));
    if (storedProfits) setProfits(JSON.parse(storedProfits));
  }, []);

  useEffect(() => {
    localStorage.setItem("items", JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    localStorage.setItem("profits", JSON.stringify(profits));
  }, [profits]);

  return (
    <div
      style={{
        background: "#ffffff",
        minHeight: "100vh",
        padding: "16px",
      }}
    >
      <div
        style={{
          maxWidth: 420,
          margin: "0 auto",
          padding: 16,
          paddingBottom: 100,
          background: "#fffdfb",
          borderRadius: 28,
          minHeight: "100vh",
        }}
      >
        {tab === "dashboard" && <Dashboard profits={profits} items={items} />}

        {tab === "inventory" && (
          <Inventory
            items={items}
            setItems={setItems}
            profits={profits}
            setProfits={setProfits}
          />
        )}

        {tab === "analytics" && (
          <Analytics
            profits={profits}
            items={items}
          />
        )}

        <BottomNav tab={tab} setTab={setTab} />
      </div>
    </div>
  );
}
