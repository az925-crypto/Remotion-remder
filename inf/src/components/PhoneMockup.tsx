import React from "react";
import {useCurrentFrame} from "remotion";
import {COLORS, clamp} from "../theme";
import {FONT_HEADLINE, FONT_CODE, FONT_BODY} from "../fonts";

interface PhoneMockupProps {
  screen?: "catalog" | "cart" | "error" | "receipt";
  cartCount?: number;
  highlightItemIndex?: number;
}

export const PhoneMockup: React.FC<PhoneMockupProps> = ({
  screen = "catalog",
  cartCount = 2,
  highlightItemIndex = -1,
}) => {
  const frame = useCurrentFrame();

  const items = [
    {name: "Nasi Ayam Geprek", price: "Rp 15.000", cat: "Makanan"},
    {name: "Es Teh Manis", price: "Rp 4.000", cat: "Minuman"},
    {name: "Roti Bakar Keju", price: "Rp 8.000", cat: "Camilan"},
    {name: "Air Mineral Dingin", price: "Rp 3.000", cat: "Minuman"},
  ];

  return (
    <div
      style={{
        width: 380,
        height: 720,
        backgroundColor: "#0F142D",
        borderRadius: 44,
        border: `4px solid ${COLORS.stroke}`,
        boxSizing: "border-box",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* Speaker notch / Dynamic Island */}
      <div
        style={{
          position: "absolute",
          top: 12,
          left: "50%",
          transform: "translateX(-50%)",
          width: 110,
          height: 24,
          backgroundColor: "#000000",
          borderRadius: 12,
          zIndex: 10,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{width: 10, height: 10, borderRadius: 5, backgroundColor: "#1A1A1A"}} />
      </div>

      {/* Status Bar */}
      <div
        style={{
          height: 48,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          padding: "0 28px 6px 28px",
          color: COLORS.white,
          fontFamily: FONT_CODE,
          fontSize: 12,
        }}
      >
        <span>10:45</span>
        <div style={{display: "flex", gap: 6}}>
          <span>5G</span>
          <span>100%</span>
        </div>
      </div>

      {/* App Header */}
      <div
        style={{
          padding: "12px 20px",
          backgroundColor: COLORS.card,
          borderBottom: `1.5px solid ${COLORS.stroke}`,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <div style={{fontFamily: FONT_HEADLINE, fontSize: 18, color: COLORS.white}}>
            Kasir<span style={{color: COLORS.lime}}>Saku</span>
          </div>
          <div style={{fontFamily: FONT_CODE, fontSize: 10, color: COLORS.muted}}>
            Kantin SMA · Stand 03
          </div>
        </div>
        <div
          style={{
            padding: "4px 10px",
            backgroundColor: COLORS.card2,
            borderRadius: 6,
            border: `1px solid ${COLORS.stroke}`,
            fontFamily: FONT_CODE,
            fontSize: 11,
            color: COLORS.lime,
          }}
        >
          {cartCount} Item
        </div>
      </div>

      {/* Phone Screen Body */}
      {screen === "error" ? (
        <div
          style={{
            flex: 1,
            padding: 24,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
            backgroundColor: "#200A15",
          }}
        >
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: 30,
              backgroundColor: COLORS.error,
              color: COLORS.white,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 32,
              fontWeight: 900,
              marginBottom: 16,
            }}
          >
            !
          </div>
          <div style={{fontFamily: FONT_HEADLINE, fontSize: 18, color: COLORS.error}}>
            APP CRASH / FREEZE
          </div>
          <div
            style={{
              fontFamily: FONT_CODE,
              fontSize: 12,
              color: COLORS.muted,
              marginTop: 8,
              lineHeight: 1.4,
            }}
          >
            TypeError: calculateTotal() got undefined product price
          </div>
        </div>
      ) : screen === "receipt" ? (
        <div
          style={{
            flex: 1,
            padding: 20,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: "100%",
              backgroundColor: COLORS.card,
              border: `2px solid ${COLORS.lime}`,
              borderRadius: 16,
              padding: 20,
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                textAlign: "center",
                fontFamily: FONT_HEADLINE,
                fontSize: 18,
                color: COLORS.lime,
                marginBottom: 12,
              }}
            >
              TRANSAKSI BERHASIL ✓
            </div>
            <div style={{borderBottom: `1px dashed ${COLORS.stroke}`, paddingBottom: 8, marginBottom: 8}}>
              <div style={{display: "flex", justifyContent: "space-between", color: COLORS.white, fontFamily: FONT_BODY, fontSize: 12}}>
                <span>Nasi Ayam Geprek x1</span>
                <span>Rp 15.000</span>
              </div>
              <div style={{display: "flex", justifyContent: "space-between", color: COLORS.white, fontFamily: FONT_BODY, fontSize: 12, marginTop: 4}}>
                <span>Es Teh Manis x2</span>
                <span>Rp 8.000</span>
              </div>
            </div>
            <div style={{display: "flex", justifyContent: "space-between", fontFamily: FONT_HEADLINE, fontSize: 16, color: COLORS.white}}>
              <span>TOTAL</span>
              <span style={{color: COLORS.lime}}>Rp 23.000</span>
            </div>
            <div
              style={{
                marginTop: 16,
                padding: "8px 0",
                backgroundColor: COLORS.lime,
                color: COLORS.ink,
                textAlign: "center",
                borderRadius: 8,
                fontFamily: FONT_CODE,
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              CETAK STRUK DIGITAL
            </div>
          </div>
        </div>
      ) : (
        <div style={{flex: 1, padding: "16px 16px 80px 16px", overflowY: "hidden"}}>
          {/* Category tabs */}
          <div style={{display: "flex", gap: 8, marginBottom: 12}}>
            {["Semua", "Makanan", "Minuman"].map((cat, i) => (
              <div
                key={cat}
                style={{
                  padding: "4px 10px",
                  borderRadius: 14,
                  backgroundColor: i === 0 ? COLORS.lime : COLORS.card2,
                  color: i === 0 ? COLORS.ink : COLORS.white,
                  fontFamily: FONT_CODE,
                  fontSize: 11,
                  fontWeight: 700,
                }}
              >
                {cat}
              </div>
            ))}
          </div>

          {/* Product Items */}
          <div style={{display: "flex", flexDirection: "column", gap: 10}}>
            {items.map((item, idx) => {
              const isHighlighted = idx === highlightItemIndex;
              return (
                <div
                  key={item.name}
                  style={{
                    padding: 12,
                    backgroundColor: isHighlighted ? COLORS.card2 : COLORS.card,
                    border: isHighlighted
                      ? `2px solid ${COLORS.lime}`
                      : `1.5px solid ${COLORS.stroke}`,
                    borderRadius: 12,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <div style={{fontFamily: FONT_BODY, fontSize: 13, color: COLORS.white, fontWeight: 600}}>
                      {item.name}
                    </div>
                    <div style={{fontFamily: FONT_CODE, fontSize: 11, color: COLORS.lime, marginTop: 2}}>
                      {item.price}
                    </div>
                  </div>
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 6,
                      backgroundColor: isHighlighted ? COLORS.lime : COLORS.card2,
                      color: isHighlighted ? COLORS.ink : COLORS.white,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: FONT_CODE,
                      fontSize: 16,
                      fontWeight: 700,
                    }}
                  >
                    +
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Floating Bottom Cart Bar */}
      <div
        style={{
          position: "absolute",
          bottom: 16,
          left: 16,
          right: 16,
          padding: "10px 16px",
          backgroundColor: COLORS.lime,
          borderRadius: 14,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          color: COLORS.ink,
        }}
      >
        <div>
          <div style={{fontFamily: FONT_CODE, fontSize: 10, fontWeight: 700}}>TOTAL BELANJA</div>
          <div style={{fontFamily: FONT_HEADLINE, fontSize: 14}}>Rp 23.000</div>
        </div>
        <div
          style={{
            padding: "4px 12px",
            backgroundColor: COLORS.ink,
            color: COLORS.lime,
            borderRadius: 8,
            fontFamily: FONT_CODE,
            fontSize: 11,
            fontWeight: 700,
          }}
        >
          BAYAR →
        </div>
      </div>
    </div>
  );
};
