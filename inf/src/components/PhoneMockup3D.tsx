import React from "react";
import {COLORS} from "../theme";
import {FONT_HEADLINE, FONT_CODE, FONT_BODY} from "../fonts";

interface PhoneMockup3DProps {
  screenType?: "catalog" | "cart" | "error" | "receipt" | "internals";
  rotateX?: number; // degrees
  rotateY?: number; // degrees
  rotateZ?: number; // degrees
  scale?: number;
  liftScreenZ?: number; // px, lifts the front screen to reveal internals!
  activeProductIndex?: number;
  freezeGlitch?: boolean;
  receiptSlideProgress?: number; // 0 to 1
}

export const PhoneMockup3D: React.FC<PhoneMockup3DProps> = ({
  screenType = "catalog",
  rotateX = 12,
  rotateY = -14,
  rotateZ = 0,
  scale = 1,
  liftScreenZ = 0,
  activeProductIndex = 0,
  freezeGlitch = false,
  receiptSlideProgress = 0,
}) => {
  const phoneWidth = 440;
  const phoneHeight = 880;

  return (
    <div
      style={{
        width: phoneWidth,
        height: phoneHeight,
        perspective: 1200,
        transformStyle: "preserve-3d",
        transform: `scale(${scale}) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`,
        position: "relative",
      }}
    >
      {/* 3D Drop Shadow / Pedestal Reflection */}
      <div
        style={{
          position: "absolute",
          width: phoneWidth + 60,
          height: 120,
          left: -30,
          bottom: -70,
          borderRadius: "50%",
          background: "radial-gradient(ellipse at center, rgba(0,0,0,0.65) 0%, rgba(7,11,36,0) 70%)",
          transform: "rotateX(75deg) translateZ(-60px)",
        }}
      />

      {/* 3D Metallic Phone Chassis Back & Side Rim */}
      <div
        style={{
          position: "absolute",
          width: phoneWidth,
          height: phoneHeight,
          borderRadius: 48,
          backgroundColor: "#0A0E2A",
          border: `4px solid ${COLORS.stroke}`,
          boxShadow: `
            -12px 16px 36px rgba(0, 0, 0, 0.7),
            -4px 4px 0px #18205C,
            -8px 8px 0px #111745,
            -12px 12px 0px #0B0F30
          `,
          overflow: "hidden",
        }}
      >
        {/* Internal Circuit Board (Revealed when liftScreenZ > 0 or internals) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "#06091F",
            backgroundImage: `
              radial-gradient(circle at 50% 40%, rgba(46, 59, 255, 0.25) 0%, transparent 70%),
              linear-gradient(to right, rgba(61, 77, 181, 0.15) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(61, 77, 181, 0.15) 1px, transparent 1px)
            `,
            backgroundSize: "24px 24px",
            padding: 32,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Central Silicon Microchip (CPU) */}
          <div
            style={{
              width: 140,
              height: 140,
              backgroundColor: COLORS.card2,
              border: `2px solid ${COLORS.lime}`,
              borderRadius: 16,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: `0 0 24px rgba(215, 255, 62, 0.3)`,
              position: "relative",
            }}
          >
            <div
              style={{
                fontFamily: FONT_HEADLINE,
                fontSize: 16,
                color: COLORS.lime,
                letterSpacing: 2,
              }}
            >
              SOC CORE
            </div>
            <div
              style={{
                fontFamily: FONT_CODE,
                fontSize: 11,
                color: COLORS.muted,
                marginTop: 4,
              }}
            >
              KASIR-ENGINE
            </div>
            {/* Golden Pins */}
            <div
              style={{
                position: "absolute",
                top: -8,
                left: 20,
                right: 20,
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} style={{width: 6, height: 8, backgroundColor: COLORS.gold, borderRadius: 2}} />
              ))}
            </div>
          </div>

          {/* Circuit Trace Lines */}
          <svg
            style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              top: 0,
              left: 0,
              pointerEvents: "none",
            }}
          >
            <path
              d="M 220 370 L 220 240 L 120 240 L 120 160"
              stroke={COLORS.lime}
              strokeWidth="2.5"
              fill="none"
              strokeDasharray="6 4"
            />
            <path
              d="M 220 510 L 220 640 L 320 640 L 320 720"
              stroke={COLORS.blue}
              strokeWidth="2.5"
              fill="none"
            />
          </svg>
        </div>
      </div>

      {/* Front Glass Screen Surface (Lifts in 3D when liftScreenZ is applied) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 44,
          backgroundColor: "#0D1333",
          border: `2px solid ${COLORS.stroke}`,
          overflow: "hidden",
          transform: `translateZ(${liftScreenZ}px)`,
          transition: "transform 0.1s ease",
          boxShadow:
            liftScreenZ > 10
              ? "0 24px 48px rgba(0,0,0,0.8), 0 0 32px rgba(215,255,62,0.2)"
              : "inset 0 0 16px rgba(255,255,255,0.06)",
        }}
      >
        {/* Dynamic Island / Camera Notch */}
        <div
          style={{
            position: "absolute",
            top: 14,
            left: "50%",
            transform: "translateX(-50%)",
            width: 110,
            height: 26,
            borderRadius: 16,
            backgroundColor: "#040612",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 14px",
            zIndex: 100,
          }}
        >
          <div style={{width: 9, height: 9, borderRadius: "50%", backgroundColor: "#151B42"}} />
          <div style={{width: 7, height: 7, borderRadius: "50%", backgroundColor: COLORS.lime}} />
        </div>

        {/* Screen Status Bar */}
        <div
          style={{
            height: 52,
            padding: "16px 28px 0 28px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily: FONT_CODE,
            fontSize: 13,
            fontWeight: 700,
            color: COLORS.white,
          }}
        >
          <span>09:41</span>
          <div style={{display: "flex", gap: 6, alignItems: "center"}}>
            <span style={{fontSize: 11, color: COLORS.lime}}>5G</span>
            <span>100%</span>
          </div>
        </div>

        {/* APP BODY CONTENT BASED ON SCREEN TYPE */}
        <div style={{padding: "12px 20px", display: "flex", flexDirection: "column", height: 790}}>
          {/* App Header */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: FONT_HEADLINE,
                  fontSize: 22,
                  color: COLORS.white,
                  letterSpacing: -0.5,
                }}
              >
                Kasir<span style={{color: COLORS.lime}}>Saku</span>
              </div>
              <div style={{fontFamily: FONT_CODE, fontSize: 11, color: COLORS.muted}}>
                Kantin Sekolah • Stand 03
              </div>
            </div>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 12,
                backgroundColor: COLORS.card,
                border: `1px solid ${COLORS.stroke}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 16,
                color: COLORS.lime,
              }}
            >
              🛒
            </div>
          </div>

          {/* SCREEN: CATALOG */}
          {screenType === "catalog" && (
            <div style={{display: "flex", flexDirection: "column", gap: 12}}>
              {/* Category Pills */}
              <div style={{display: "flex", gap: 8}}>
                {["Semua", "Minuman", "Makanan"].map((cat, idx) => (
                  <div
                    key={cat}
                    style={{
                      padding: "6px 14px",
                      borderRadius: 12,
                      backgroundColor: idx === 0 ? COLORS.lime : COLORS.card,
                      color: idx === 0 ? COLORS.ink : COLORS.white,
                      fontFamily: FONT_CODE,
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  >
                    {cat}
                  </div>
                ))}
              </div>

              {/* Product Cards Grid */}
              <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 6}}>
                {[
                  {name: "Es Teh Manis", price: "Rp 3.000", tag: "Laris", icon: "🍹"},
                  {name: "Nasi Uduk Komplit", price: "Rp 10.000", tag: "Kenyang", icon: "🍱"},
                  {name: "Roti Bakar Coklat", price: "Rp 7.000", tag: "Snack", icon: "🥪"},
                  {name: "Air Mineral Dingin", price: "Rp 2.500", tag: "Hemat", icon: "🧊"},
                ].map((item, idx) => {
                  const isSelected = idx === activeProductIndex;
                  return (
                    <div
                      key={item.name}
                      style={{
                        backgroundColor: COLORS.card,
                        border: isSelected ? `2px solid ${COLORS.lime}` : `1px solid ${COLORS.stroke}`,
                        borderRadius: 18,
                        padding: 14,
                        display: "flex",
                        flexDirection: "column",
                        gap: 6,
                        boxShadow: isSelected ? "0 8px 16px rgba(215,255,62,0.15)" : "none",
                        transform: isSelected ? "scale(1.03)" : "scale(1)",
                      }}
                    >
                      <div style={{fontSize: 28}}>{item.icon}</div>
                      <div
                        style={{
                          fontFamily: FONT_BODY,
                          fontSize: 14,
                          fontWeight: 700,
                          color: COLORS.white,
                          lineHeight: 1.2,
                        }}
                      >
                        {item.name}
                      </div>
                      <div
                        style={{
                          fontFamily: FONT_CODE,
                          fontSize: 13,
                          fontWeight: 700,
                          color: COLORS.lime,
                        }}
                      >
                        {item.price}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Quick Checkout Bar */}
              <div
                style={{
                  marginTop: 20,
                  backgroundColor: COLORS.card2,
                  border: `1.5px solid ${COLORS.stroke}`,
                  borderRadius: 18,
                  padding: "14px 18px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <div style={{fontFamily: FONT_CODE, fontSize: 11, color: COLORS.muted}}>2 Item Terpilih</div>
                  <div style={{fontFamily: FONT_HEADLINE, fontSize: 18, color: COLORS.white}}>Rp 13.000</div>
                </div>
                <div
                  style={{
                    backgroundColor: COLORS.lime,
                    color: COLORS.ink,
                    padding: "8px 18px",
                    borderRadius: 12,
                    fontFamily: FONT_CODE,
                    fontSize: 13,
                    fontWeight: 700,
                  }}
                >
                  Bayar →
                </div>
              </div>
            </div>
          )}

          {/* SCREEN: CART */}
          {screenType === "cart" && (
            <div style={{display: "flex", flexDirection: "column", gap: 14}}>
              <div style={{fontFamily: FONT_HEADLINE, fontSize: 18, color: COLORS.white}}>Rincian Pesanan</div>
              <div style={{backgroundColor: COLORS.card, borderRadius: 16, padding: 14, display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                <div>
                  <div style={{fontFamily: FONT_BODY, fontSize: 14, color: COLORS.white, fontWeight: 700}}>Nasi Uduk Komplit</div>
                  <div style={{fontFamily: FONT_CODE, fontSize: 12, color: COLORS.lime}}>1x @ Rp 10.000</div>
                </div>
                <div style={{fontFamily: FONT_HEADLINE, fontSize: 15, color: COLORS.white}}>Rp 10.000</div>
              </div>

              <div style={{backgroundColor: COLORS.card, borderRadius: 16, padding: 14, display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                <div>
                  <div style={{fontFamily: FONT_BODY, fontSize: 14, color: COLORS.white, fontWeight: 700}}>Es Teh Manis</div>
                  <div style={{fontFamily: FONT_CODE, fontSize: 12, color: COLORS.lime}}>1x @ Rp 3.000</div>
                </div>
                <div style={{fontFamily: FONT_HEADLINE, fontSize: 15, color: COLORS.white}}>Rp 3.000</div>
              </div>

              {/* Discount Logic */}
              <div style={{backgroundColor: "rgba(215, 255, 62, 0.12)", border: `1px dashed ${COLORS.lime}`, borderRadius: 16, padding: 14, display: "flex", justifyContent: "space-between"}}>
                <div style={{fontFamily: FONT_CODE, fontSize: 13, color: COLORS.lime, fontWeight: 700}}>Diskon Siswa (10%)</div>
                <div style={{fontFamily: FONT_CODE, fontSize: 13, color: COLORS.lime, fontWeight: 700}}>- Rp 1.300</div>
              </div>

              {/* Total Calculation */}
              <div style={{marginTop: "auto", borderTop: `1px solid ${COLORS.stroke}`, paddingTop: 14, display: "flex", justifyContent: "space-between", alignItems: "baseline"}}>
                <div style={{fontFamily: FONT_BODY, fontSize: 15, color: COLORS.muted}}>Total Bayar</div>
                <div style={{fontFamily: FONT_HEADLINE, fontSize: 26, color: COLORS.lime}}>Rp 11.700</div>
              </div>

              <div
                style={{
                  backgroundColor: COLORS.blue,
                  color: COLORS.white,
                  padding: "16px",
                  borderRadius: 16,
                  textAlign: "center",
                  fontFamily: FONT_HEADLINE,
                  fontSize: 16,
                  letterSpacing: 0.5,
                }}
              >
                PROSES PEMBAYARAN
              </div>
            </div>
          )}

          {/* SCREEN: ERROR / GLITCH */}
          {screenType === "error" && (
            <div style={{display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: 500, textAlign: "center"}}>
              <div style={{fontSize: 54, marginBottom: 12}}>⚠️</div>
              <div style={{fontFamily: FONT_HEADLINE, fontSize: 24, color: COLORS.error, marginBottom: 8}}>
                SYSTEM CRASH!
              </div>
              <div style={{fontFamily: FONT_CODE, fontSize: 13, color: COLORS.muted, lineHeight: 1.5}}>
                Calculation Error: Total price overflow
              </div>
              <div
                style={{
                  marginTop: 24,
                  backgroundColor: "rgba(255, 77, 109, 0.18)",
                  border: `2px solid ${COLORS.error}`,
                  padding: "12px 24px",
                  borderRadius: 14,
                  fontFamily: FONT_CODE,
                  fontSize: 22,
                  fontWeight: 700,
                  color: COLORS.error,
                }}
              >
                Rp -999.000 !
              </div>
              {freezeGlitch && (
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "repeating-linear-gradient(0deg, rgba(255,77,109,0.15) 0px, transparent 4px)",
                    pointerEvents: "none",
                  }}
                />
              )}
            </div>
          )}

          {/* SCREEN: RECEIPT (SUCCESS) */}
          {screenType === "receipt" && (
            <div style={{display: "flex", flexDirection: "column", alignItems: "center", marginTop: 40}}>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: "50%",
                  backgroundColor: COLORS.lime,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 32,
                  color: COLORS.ink,
                  fontWeight: 900,
                  marginBottom: 16,
                }}
              >
                ✓
              </div>
              <div style={{fontFamily: FONT_HEADLINE, fontSize: 24, color: COLORS.white}}>TRANSAKSI BERHASIL</div>
              <div style={{fontFamily: FONT_CODE, fontSize: 13, color: COLORS.lime, marginTop: 4}}>
                ID: TRX-202611-049
              </div>
            </div>
          )}
        </div>

        {/* 3D Physical Printed Paper Receipt Sliding out from top */}
        {receiptSlideProgress > 0 && (
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 36,
              right: 36,
              backgroundColor: "#F4F6FB",
              color: "#080C1F",
              padding: "18px 20px",
              borderRadius: "0 0 16px 16px",
              boxShadow: "0 18px 36px rgba(0,0,0,0.6)",
              transform: `translateY(${-100 + receiptSlideProgress * 180}px) translateZ(30px)`,
              borderTop: "3px dashed #BDC3D4",
              fontFamily: FONT_CODE,
              fontSize: 12,
              lineHeight: 1.4,
              zIndex: 120,
            }}
          >
            <div style={{textAlign: "center", fontWeight: 700, fontSize: 14}}>KASIRSAKU RECEIPT</div>
            <div style={{textAlign: "center", color: "#6A728A", fontSize: 11}}>Kantin Sekolah Wirausaha</div>
            <div style={{borderBottom: "1px dashed #A0A8BF", margin: "8px 0"}} />
            <div style={{display: "flex", justifyContent: "space-between"}}>
              <span>1x Nasi Uduk</span>
              <span>Rp 10.000</span>
            </div>
            <div style={{display: "flex", justifyContent: "space-between"}}>
              <span>1x Es Teh</span>
              <span>Rp 3.000</span>
            </div>
            <div style={{display: "flex", justifyContent: "space-between", color: "#1E8E3E", fontWeight: 700}}>
              <span>Diskon Siswa</span>
              <span>- Rp 1.300</span>
            </div>
            <div style={{borderBottom: "1px dashed #A0A8BF", margin: "8px 0"}} />
            <div style={{display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: 14}}>
              <span>TOTAL</span>
              <span>Rp 11.700</span>
            </div>
            <div
              style={{
                marginTop: 12,
                border: "2px solid #1E8E3E",
                color: "#1E8E3E",
                padding: "4px 8px",
                borderRadius: 6,
                fontWeight: 900,
                textAlign: "center",
                fontSize: 14,
                letterSpacing: 2,
                transform: "rotate(-4deg)",
              }}
            >
              LUNAS ✓
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
