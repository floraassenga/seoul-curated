"use client";

import { useMemo, useState } from "react";
import { InventoryItem, ProfitRecord, categories, Category } from "../types";
import Card from "../components/Card";

export default function Inventory({
  items,
  setItems,
  profits,
  setProfits,
}: {
  items: InventoryItem[];
  setItems: (items: InventoryItem[]) => void;
  profits: ProfitRecord[];
  setProfits: (profits: ProfitRecord[]) => void;
}) {
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [quantity, setQuantity] = useState("");
  const [costPrice, setCostPrice] = useState("");
  const [sellingPriceInput, setSellingPriceInput] = useState("");
  const [category, setCategory] =
    useState<Exclude<Category, "All">>("Cleansers");

  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [activeBrand, setActiveBrand] = useState("All");

  const [sellingIndex, setSellingIndex] = useState<number | null>(null);
  const [sellQuantity, setSellQuantity] = useState(1);
  const [sellPrice, setSellPrice] = useState("");

  const [showAddModal, setShowAddModal] = useState(false);

  const [successPopup, setSuccessPopup] = useState<{
    open: boolean;
    title: string;
    message: string;
  }>({
    open: false,
    title: "",
    message: "",
  });

  const normalize = (value?: string) => (value ?? "").trim().toLowerCase();

  const formatTZS = (amount: number) =>
    `${new Intl.NumberFormat("en-TZ", {
      maximumFractionDigits: 0,
    }).format(amount)} TSH`;

  const showPopup = (title: string, message: string) => {
    setSuccessPopup({
      open: true,
      title,
      message,
    });
  };

  const closePopup = () => {
    setSuccessPopup({
      open: false,
      title: "",
      message: "",
    });
  };

  const resetAddForm = () => {
    setName("");
    setBrand("");
    setQuantity("");
    setCostPrice("");
    setSellingPriceInput("");
    setCategory("Cleansers");
  };

  const closeAddModal = () => {
    setShowAddModal(false);
    resetAddForm();
  };

  const getCategoryVisual = (category: Exclude<Category, "All">) => {
    switch (category) {
      case "Cleansers":
        return "🫧";
      case "Toners and Mist":
        return "💦";
      case "Essence and Serums":
        return "✨";
      case "Moisturisers":
        return "🧴";
      case "Suncare":
        return "🌞";
      case "Masks":
        return "🎭";
      default:
        return "🧴";
    }
  };

  const addItem = () => {
    if (
      !name.trim() ||
      !brand.trim() ||
      !quantity ||
      !costPrice ||
      !sellingPriceInput
    ) {
      return;
    }

    const normalizedName = normalize(name);
    const normalizedBrand = normalize(brand);
    const qtyToAdd = Number(quantity);
    const priceToSet = Number(costPrice);
    const sellingPriceToSet = Number(sellingPriceInput);

    if (qtyToAdd <= 0 || priceToSet < 0 || sellingPriceToSet <= 0) return;

    const existingIndex = items.findIndex(
      (item) =>
        normalize(item.name) === normalizedName &&
        normalize(item.brand) === normalizedBrand &&
        item.category === category
    );

    if (existingIndex !== -1) {
      const updatedItems = items.map((item, index) =>
        index === existingIndex
          ? {
              ...item,
              quantity: item.quantity + qtyToAdd,
              costPrice: priceToSet,
              sellingPrice: sellingPriceToSet,
            }
          : item
      );

      setItems(updatedItems);

      showPopup(
        "Item updated ✨",
        `${name.trim()} stock was increased by ${qtyToAdd}.`
      );
    } else {
      setItems([
        ...items,
        {
          name: name.trim(),
          brand: brand.trim(),
          quantity: qtyToAdd,
          costPrice: priceToSet,
          sellingPrice: sellingPriceToSet,
          category,
        },
      ]);

      showPopup(
        "Item added ✨",
        `${name.trim()} has been added to your inventory.`
      );
    }

    closeAddModal();
  };

  const openSellPanel = (index: number) => {
    setSellingIndex(index);
    setSellQuantity(1);
    setSellPrice(
      items[index] && typeof items[index].sellingPrice === "number"
        ? String(items[index].sellingPrice)
        : ""
    );
  };

  const closeSellPanel = () => {
    setSellingIndex(null);
    setSellQuantity(1);
    setSellPrice("");
  };

  const confirmSell = () => {
    if (sellingIndex === null) return;

    const item = items[sellingIndex];
    if (!item) return;

    const price = Number(sellPrice);

    if (!sellQuantity || sellQuantity <= 0) return;
    if (!price || price <= 0) return;

    if (sellQuantity > item.quantity) {
      alert("Not enough stock available");
      return;
    }

    const totalSale = price * sellQuantity;

    setItems(
      items.map((i, idx) =>
        idx === sellingIndex
          ? { ...i, quantity: i.quantity - sellQuantity }
          : i
      )
    );

    setProfits([
      ...profits,
      {
        name: item.name,
        brand: item.brand ?? "",
        category: item.category,
        quantitySold: sellQuantity,
        costPrice: item.costPrice,
        sellingPrice: price,
        profit: (price - item.costPrice) * sellQuantity,
        date: new Date().toISOString(),
      },
    ]);

    closeSellPanel();

    showPopup(
      "Item sold 💸",
      `${sellQuantity} ${item.name} sold for ${formatTZS(totalSale)}.`
    );
  };

  const brands = useMemo(() => {
    const uniqueBrands = Array.from(
      new Set(
        items
          .map((item) => item.brand?.trim())
          .filter((brand): brand is string => Boolean(brand))
      )
    ).sort((a, b) => a.localeCompare(b));

    return ["All", ...uniqueBrands];
  }, [items]);

  const filteredItems = items.filter((item) => {
    const categoryMatch =
      activeCategory === "All" || item.category === activeCategory;

    const brandMatch =
      activeBrand === "All" ||
      normalize(item.brand) === normalize(activeBrand);

    return categoryMatch && brandMatch;
  });

  const getCardBg = (index: number) => {
    const backgrounds = ["#fdecef", "#eef2ff", "#fff5df", "#eef7fb"];
    return backgrounds[index % backgrounds.length];
  };

  return (
    <div>
      <style jsx>{`
        .inventory-input::placeholder {
          color: #9a857d;
          opacity: 1;
        }
      `}</style>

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
        SeoulCurated
      </h1>

      <p
        style={{
          color: "#8a6f66",
          marginBottom: 16,
          fontSize: 16,
        }}
      >
        Manage your skincare inventory
      </p>

      <div style={{ marginBottom: 18 }}>
        <img
          src="/banner-skincare.png"
          alt="Find the right cream for your skin"
          style={{
            width: "100%",
            height: 200,
            objectFit: "cover",
            borderRadius: 28,
            display: "block",
          }}
        />
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 18,
          gap: 12,
        }}
      >
        <div>
          <h3
            style={{
              margin: "0 0 4px 0",
              color: "#2b1c18",
              fontSize: 22,
            }}
          >
            Inventory
          </h3>
          <p
            style={{
              margin: 0,
              color: "#8a6f66",
              fontSize: 14,
            }}
          >
            Add and manage your skincare products
          </p>
        </div>

        <button onClick={() => setShowAddModal(true)} style={primaryButtonStyle}>
          + Add Item
        </button>
      </div>

      <div
        style={{
          display: "flex",
          gap: 10,
          overflowX: "auto",
          marginBottom: 14,
          paddingBottom: 4,
        }}
      >
        {categories.map((cat) => {
          const active = activeCategory === cat;

          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                border: "none",
                borderRadius: 18,
                padding: "12px 18px",
                background: active ? "#f7a89a" : "#fbeeea",
                color: active ? "#2b1c18" : "#5f4d47",
                fontWeight: 500,
                whiteSpace: "nowrap",
                cursor: "pointer",
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div
        style={{
          display: "flex",
          gap: 10,
          overflowX: "auto",
          marginBottom: 18,
          paddingBottom: 4,
        }}
      >
        {brands.map((brandOption) => {
          const active = activeBrand === brandOption;

          return (
            <button
              key={brandOption}
              onClick={() => setActiveBrand(brandOption)}
              style={{
                border: "none",
                borderRadius: 18,
                padding: "10px 16px",
                background: active ? "#dfeffd" : "#f4f7fb",
                color: active ? "#1f3340" : "#556571",
                fontWeight: 500,
                whiteSpace: "nowrap",
                cursor: "pointer",
              }}
            >
              {brandOption}
            </button>
          );
        })}
      </div>

      {filteredItems.length === 0 ? (
        <Card background="#f9f9f9">
          <p style={{ margin: 0, color: "#7d7d7d" }}>
            No items match this filter.
          </p>
        </Card>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 12,
          }}
        >
          {filteredItems.map((item, i) => {
            const originalIndex = items.findIndex(
              (x) =>
                normalize(x.name) === normalize(item.name) &&
                normalize(x.brand) === normalize(item.brand) &&
                x.category === item.category
            );

            return (
              <Card
                key={`${item.name}-${item.brand}-${item.category}-${i}`}
                background={getCardBg(i)}
              >
                <div
                  style={{
                    width: "100%",
                    height: 110,
                    borderRadius: 18,
                    marginBottom: 12,
                    background: "#ffffffaa",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 36,
                  }}
                >
                  {getCategoryVisual(item.category)}
                </div>

                <h3
                  style={{
                    margin: "0 0 6px 0",
                    fontSize: 15,
                    lineHeight: 1.3,
                    color: "#2b1c18",
                  }}
                >
                  {item.name}
                </h3>

                <p
                  style={{
                    margin: "0 0 4px 0",
                    color: "#7a645c",
                    fontSize: 13,
                  }}
                >
                  {item.brand || "No brand"}
                </p>

                <p
                  style={{
                    margin: "0 0 10px 0",
                    color: "#7a645c",
                    fontSize: 13,
                  }}
                >
                  {item.category}
                </p>

                <p
                  style={{
                    margin: "0 0 8px 0",
                    color: "#5b433b",
                    fontWeight: 600,
                    fontSize: 15,
                    lineHeight: 1.2,
                    letterSpacing: 0.1,
                    fontFamily: '"Trebuchet MS", "Avenir Next", sans-serif',
                  }}
                >
                  {formatTZS(item.sellingPrice ?? 0)}
                </p>

                <p
                  style={{
                    margin: "0 0 12px 0",
                    color:
                      item.quantity < 1
                        ? "#c96f6f"
                        : item.quantity <= 2
                        ? "#d98989"
                        : "#8a6f66",
                    fontSize: 13,
                    fontWeight: 700,
                  }}
                >
                  {item.quantity < 1
                    ? "Out of stock"
                    : item.quantity === 1
                    ? "1 item left"
                    : item.quantity === 2
                    ? "2 items left"
                    : `${item.quantity} left`}
                </p>

                {item.quantity < 1 ? (
                  <button
                    onClick={() => {
                      if (originalIndex < 0) return;

                      const confirmed = window.confirm(
                        `Remove ${item.name} from inventory?`
                      );

                      if (!confirmed) return;

                      setItems(items.filter((_, idx) => idx !== originalIndex));

                      showPopup(
                        "Item removed 🗑️",
                        `${item.name} has been removed from your inventory.`
                      );
                    }}
                    style={removeButtonStyle}
                  >
                    Remove
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      if (originalIndex >= 0) openSellPanel(originalIndex);
                    }}
                    style={secondaryButtonStyle}
                  >
                    Sell
                  </button>
                )}
              </Card>
            );
          })}
        </div>
      )}

      {showAddModal && (
        <div style={overlayStyle}>
          <div style={modalStyle}>
            <h3
              style={{
                marginTop: 0,
                marginBottom: 14,
                color: "#2b1c18",
                fontSize: 22,
              }}
            >
              Add Item
            </h3>

            <div style={{ display: "grid", gap: 10 }}>
              <input
                className="inventory-input"
                placeholder="Product name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={inputStyle}
              />

              <input
                className="inventory-input"
                placeholder="Brand"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                style={inputStyle}
              />

              <input
                className="inventory-input"
                placeholder="Quantity"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                style={inputStyle}
                type="number"
              />

              <input
                className="inventory-input"
                placeholder="Cost price"
                value={costPrice}
                onChange={(e) => setCostPrice(e.target.value)}
                style={inputStyle}
                type="number"
              />

              <input
                className="inventory-input"
                placeholder="Selling price"
                value={sellingPriceInput}
                onChange={(e) => setSellingPriceInput(e.target.value)}
                style={inputStyle}
                type="number"
              />

              <select
                className="inventory-input"
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as Exclude<Category, "All">)
                }
                style={inputStyle}
              >
                {categories
                  .filter((c) => c !== "All")
                  .map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
              </select>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 92px",
                gap: 12,
                marginTop: 18,
              }}
            >
              <button onClick={addItem} style={sellConfirmButtonStyle}>
                Save
              </button>

              <button onClick={closeAddModal} style={qtyBoxStyle}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {sellingIndex !== null && items[sellingIndex] && (
        <div style={overlayStyle}>
          <div style={modalStyle}>
            <h3
              style={{
                marginTop: 0,
                marginBottom: 8,
                color: "#2b1c18",
                fontSize: 22,
              }}
            >
              Sell Item
            </h3>

            <p
              style={{ margin: "0 0 4px 0", color: "#2b1c18", fontWeight: 600 }}
            >
              {items[sellingIndex].name}
            </p>

            <p style={{ margin: "0 0 18px 0", color: "#8a6f66", fontSize: 14 }}>
              Stock available: {items[sellingIndex].quantity}
            </p>

            <div style={{ marginBottom: 16 }}>
              <p
                style={{
                  margin: "0 0 8px 0",
                  color: "#6f5951",
                  fontSize: 14,
                  fontWeight: 500,
                }}
              >
                Quantity
              </p>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <button
                  onClick={() => setSellQuantity((prev) => Math.max(1, prev - 1))}
                  style={qtyButtonStyle}
                >
                  −
                </button>

                <div
                  style={{
                    minWidth: 50,
                    textAlign: "center",
                    fontSize: 22,
                    fontWeight: 700,
                    color: "#2b1c18",
                  }}
                >
                  {sellQuantity}
                </div>

                <button
                  onClick={() =>
                    setSellQuantity((prev) =>
                      Math.min(items[sellingIndex].quantity, prev + 1)
                    )
                  }
                  style={qtyButtonStyle}
                >
                  +
                </button>
              </div>
            </div>

            <div style={{ marginBottom: 20 }}>
              <p
                style={{
                  margin: "0 0 8px 0",
                  color: "#6f5951",
                  fontSize: 14,
                  fontWeight: 500,
                }}
              >
                Selling price per item
              </p>

              <input
                className="inventory-input"
                type="number"
                placeholder="Enter price in TZS"
                value={sellPrice}
                onChange={(e) => setSellPrice(e.target.value)}
                style={inputStyle}
              />
            </div>

            {sellPrice && Number(sellPrice) > 0 && (
              <div
                style={{
                  marginBottom: 18,
                  padding: 12,
                  borderRadius: 16,
                  background: "#fff5f8",
                }}
              >
                <p style={{ margin: "0 0 6px 0", color: "#6f5951", fontSize: 14 }}>
                  Selling price: {formatTZS(Number(sellPrice))}
                </p>
                <p style={{ margin: "0 0 6px 0", color: "#6f5951", fontSize: 14 }}>
                  Total sale: {formatTZS(Number(sellPrice) * sellQuantity)}
                </p>
              </div>
            )}

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 92px",
                gap: 12,
              }}
            >
              <button onClick={confirmSell} style={sellConfirmButtonStyle}>
                Checkout
              </button>

              <button onClick={closeSellPanel} style={qtyBoxStyle}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {successPopup.open && (
        <div style={overlayStyle}>
          <div
            style={{
              width: "100%",
              maxWidth: 340,
              background: "#ffffff",
              borderRadius: 28,
              padding: 22,
              boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: 20,
                background: "#fff2eb",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 14px auto",
                fontSize: 30,
              }}
            >
              ✨
            </div>

            <h3
              style={{
                margin: "0 0 8px 0",
                color: "#2b1c18",
                fontSize: 22,
              }}
            >
              {successPopup.title}
            </h3>

            <p
              style={{
                margin: "0 0 18px 0",
                color: "#8a6f66",
                fontSize: 14,
                lineHeight: 1.5,
              }}
            >
              {successPopup.message}
            </p>

            <button onClick={closePopup} style={primaryButtonStyle}>
              Okay
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const overlayStyle: React.CSSProperties = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.25)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: 20,
  zIndex: 60,
};

const modalStyle: React.CSSProperties = {
  width: "100%",
  maxWidth: 360,
  background: "#ffffff",
  borderRadius: 28,
  padding: 20,
  boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "12px 14px",
  borderRadius: 14,
  border: "1px solid #d9cfc9",
  background: "#ffffff",
  fontSize: 14,
  outline: "none",
  boxSizing: "border-box",
  color: "#2b1c18",
};

const primaryButtonStyle: React.CSSProperties = {
  border: "none",
  borderRadius: 16,
  padding: "12px 16px",
  background: "#f7a89a",
  color: "#2b1c18",
  fontWeight: 700,
  cursor: "pointer",
  whiteSpace: "nowrap",
};

const secondaryButtonStyle: React.CSSProperties = {
  border: "none",
  borderRadius: 14,
  padding: "10px 14px",
  background: "#ffffff",
  color: "#2b1c18",
  fontWeight: 600,
  cursor: "pointer",
  width: "100%",
};

const removeButtonStyle: React.CSSProperties = {
  border: "none",
  borderRadius: 14,
  padding: "10px 14px",
  background: "#ffe3e3",
  color: "#9b4b4b",
  fontWeight: 700,
  cursor: "pointer",
  width: "100%",
};

const qtyButtonStyle: React.CSSProperties = {
  width: 42,
  height: 42,
  border: "none",
  borderRadius: 12,
  background: "#f7c9d6",
  color: "#ffffff",
  fontSize: 24,
  fontWeight: 700,
  cursor: "pointer",
};

const qtyBoxStyle: React.CSSProperties = {
  border: "1px solid #eadfda",
  borderRadius: 16,
  background: "#ffffff",
  color: "#2b1c18",
  fontWeight: 600,
  cursor: "pointer",
};

const sellConfirmButtonStyle: React.CSSProperties = {
  border: "none",
  borderRadius: 16,
  padding: "12px 16px",
  background: "#f4bfd0",
  color: "#ffffff",
  fontWeight: 700,
  fontSize: 16,
  cursor: "pointer",
};