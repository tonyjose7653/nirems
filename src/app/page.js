"use client";

import { motion } from "framer-motion";

export default function Home() {
  return (
    <main style={{ backgroundColor: "#0B0B0F", color: "white", minHeight: "100vh" }}>

      {/* NAVBAR */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "20px 50px",
        alignItems: "center",
        borderBottom: "1px solid #1a1a1a"
      }}>
        <h2 style={{ color: "#D4AF37", letterSpacing: "2px" }}>
          NIREMS
        </h2>

        <div style={{ display: "flex", gap: "25px", fontSize: "14px" }}>
          {["Home", "Services", "Work", "Contact"].map((item) => (
            <span key={item} style={{ cursor: "pointer" }}>
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* HERO */}
      <div style={{ textAlign: "center", padding: "80px 20px" }}>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            color: "#D4AF37",
            fontSize: "70px",
            letterSpacing: "3px"
          }}
        >
          NIREMS
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          style={{ fontSize: "20px" }}
        >
          We Build Modern Digital Experiences
        </motion.p>

        {/* BUTTONS */}
        <div style={{ display: "flex", gap: "15px", justifyContent: "center", marginTop: "30px" }}>

          <button style={{
            backgroundColor: "#D4AF37",
            color: "#0B0B0F",
            padding: "12px 25px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            boxShadow: "0 0 20px #D4AF37"
          }}>
            Start Project
          </button>

          <button style={{
            backgroundColor: "transparent",
            color: "#D4AF37",
            border: "1px solid #D4AF37",
            padding: "12px 25px",
            borderRadius: "8px",
            cursor: "pointer"
          }}>
            View Work
          </button>

        </div>
      </div>

      {/* SERVICES */}
      <div style={{ textAlign: "center", padding: "50px 20px" }}>
        <h2 style={{ color: "#D4AF37" }}>Our Services</h2>

        <div style={{
          display: "flex",
          gap: "20px",
          justifyContent: "center",
          flexWrap: "wrap",
          marginTop: "30px"
        }}>

          {["Web Dev", "Apps", "UI/UX", "Marketing"].map((service) => (
            <div
              key={service}
              style={{
                border: "1px solid #D4AF37",
                padding: "20px",
                width: "200px",
                borderRadius: "10px",
                transition: "0.3s",
                cursor: "pointer"
              }}
              onMouseOver={(e) => e.currentTarget.style.boxShadow = "0 0 20px #D4AF37"}
              onMouseOut={(e) => e.currentTarget.style.boxShadow = "none"}
            >
              {service}
            </div>
          ))}

        </div>
      </div>

<a
  href="https://wa.me/+919048681878"
  target="_blank"
  style={{
    position: "fixed",
    bottom: "20px",
    right: "20px",
    backgroundColor: "#25D366",
    color: "white",
    padding: "15px",
    borderRadius: "50%",
    textDecoration: "none",
    fontSize: "20px"
  }}
>
  💬
</a>
    </main>
  );
}