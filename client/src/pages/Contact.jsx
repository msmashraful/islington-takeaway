import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message submitted successfully");
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8f7f2",
        padding: "40px 16px 60px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {/* top heading */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "32px",
          }}
        >
          <h1
            style={{
              margin: "0 0 10px",
              fontSize: "clamp(34px, 6vw, 58px)",
              fontWeight: "800",
              color: "#1f2937",
              letterSpacing: "-0.03em",
            }}
          >
            Contact <span style={{ color: "#ef6a63" }}>Us</span>
          </h1>

          <p
            style={{
              margin: 0,
              color: "#6b7280",
              fontSize: "16px",
              lineHeight: 1.8,
              maxWidth: "760px",
              marginInline: "auto",
            }}
          >
            Have questions, feedback, or need support with your order? Get in touch
            with us anytime. We are here to help.
          </p>
        </div>

        {/* main grid */}
        <div
          className="contact-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "0.95fr 1.05fr",
            gap: "24px",
            alignItems: "start",
          }}
        >
          {/* LEFT PANEL */}
          <div
            style={{
              background: "linear-gradient(135deg, #8fc174 0%, #77af5b 100%)",
              borderRadius: "28px",
              padding: "30px 24px",
              color: "#ffffff",
              boxShadow: "0 18px 38px rgba(0,0,0,0.08)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                width: "180px",
                height: "180px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.10)",
                top: "-50px",
                right: "-40px",
              }}
            />
            <div
              style={{
                position: "absolute",
                width: "120px",
                height: "120px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.08)",
                bottom: "10px",
                left: "-24px",
              }}
            />

            <div style={{ position: "relative", zIndex: 2 }}>
              <div
                style={{
                  width: "96px",
                  height: "96px",
                  borderRadius: "24px",
                  background: "#ffffff",
                  color: "#1f2937",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "40px",
                  fontWeight: "800",
                  marginBottom: "22px",
                  boxShadow: "0 12px 24px rgba(0,0,0,0.12)",
                }}
              >
                💬
              </div>

              <h2
                style={{
                  margin: "0 0 10px",
                  fontSize: "clamp(28px, 5vw, 42px)",
                  fontWeight: "800",
                  lineHeight: 1.1,
                  letterSpacing: "-0.03em",
                  color: "#ffffff",
                }}
              >
                Let’s Talk
              </h2>

              <p
                style={{
                  margin: "0 0 24px",
                  color: "rgba(255,255,255,0.92)",
                  fontSize: "15px",
                  lineHeight: 1.8,
                }}
              >
                Reach us directly through phone, email, location, or WhatsApp.
                We usually reply as quickly as possible.
              </p>

              <div
                style={{
                  display: "grid",
                  gap: "14px",
                  marginBottom: "18px",
                }}
              >
                <div
                  style={{
                    background: "rgba(255,255,255,0.14)",
                    border: "1px solid rgba(255,255,255,0.22)",
                    borderRadius: "18px",
                    padding: "16px",
                  }}
                >
                  <div style={{ fontSize: "13px", opacity: 0.9, marginBottom: "6px" }}>
                    Phone Number
                  </div>
                  <div style={{ fontWeight: "700", fontSize: "17px" }}>
                    020 7226 8056, 020 7226 3999
                  </div>
                </div>

                <div
                  style={{
                    background: "rgba(255,255,255,0.14)",
                    border: "1px solid rgba(255,255,255,0.22)",
                    borderRadius: "18px",
                    padding: "16px",
                  }}
                >
                  <div style={{ fontSize: "13px", opacity: 0.9, marginBottom: "6px" }}>
                    Email Address
                  </div>
                  <div style={{ fontWeight: "700", fontSize: "17px", wordBreak: "break-word" }}>
                    support@monsoon.com
                  </div>
                </div>

                <div
                  style={{
                    background: "rgba(255,255,255,0.14)",
                    border: "1px solid rgba(255,255,255,0.22)",
                    borderRadius: "18px",
                    padding: "16px",
                  }}
                >
                  <div style={{ fontSize: "13px", opacity: 0.9, marginBottom: "6px" }}>
                    Location
                  </div>
                  <div style={{ fontWeight: "700", fontSize: "17px" }}>
                    336 Essex Road, Islington, London N1 3PB
                  </div>
                </div>
              </div>

              {/* whatsapp card */}
              <div
                style={{
                  background: "#ffffff",
                  color: "#1f2937",
                  borderRadius: "22px",
                  padding: "18px",
                  boxShadow: "0 14px 28px rgba(0,0,0,0.12)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    marginBottom: "12px",
                  }}
                >
                  <div
                    style={{
                      width: "58px",
                      height: "58px",
                      borderRadius: "18px",
                      background: "#dcfce7",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "28px",
                    }}
                  >
                    📱
                  </div>

                  <div>
                    <div
                      style={{
                        fontSize: "20px",
                        fontWeight: "800",
                        color: "#1f2937",
                        marginBottom: "4px",
                      }}
                    >
                      WhatsApp Support
                    </div>
                    <div
                      style={{
                        fontSize: "14px",
                        color: "#6b7280",
                      }}
                    >
                      Chat with us directly for quick support
                    </div>
                  </div>
                </div>

                <a
                  href="https://wa.me/447000000000"
                  target="_blank"
                  rel="noreferrer"
                  style={{ textDecoration: "none" }}
                >
                  <button
                    style={{
                      width: "100%",
                      background: "#25D366",
                      color: "#ffffff",
                      border: "none",
                      padding: "14px 18px",
                      borderRadius: "16px",
                      fontWeight: "800",
                      fontSize: "15px",
                      cursor: "pointer",
                      boxShadow: "0 12px 24px rgba(37,211,102,0.22)",
                    }}
                  >
                    Chat on WhatsApp
                  </button>
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL */}
          <div
            style={{
              display: "grid",
              gap: "24px",
            }}
          >
            {/* form */}
            <div
              style={{
                background: "#ffffff",
                border: "1px solid #eee6dc",
                borderRadius: "28px",
                padding: "30px",
                boxShadow: "0 14px 32px rgba(0,0,0,0.05)",
              }}
            >
              <div style={{ marginBottom: "22px" }}>
                <h2
                  style={{
                    margin: "0 0 8px",
                    fontSize: "30px",
                    fontWeight: "800",
                    color: "#1f2937",
                    letterSpacing: "-0.02em",
                  }}
                >
                  Send a Message
                </h2>

                <p
                  style={{
                    margin: 0,
                    color: "#6b7280",
                    fontSize: "15px",
                    lineHeight: 1.7,
                  }}
                >
                  Fill out the form below and we will get back to you soon.
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                <div
                  className="contact-form-grid"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "16px",
                  }}
                >
                  <div>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "8px",
                        fontWeight: "700",
                        color: "#374151",
                        fontSize: "14px",
                      }}
                    >
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                      style={{
                        width: "100%",
                        padding: "14px 14px",
                        borderRadius: "14px",
                        border: "1px solid #ddd6ca",
                        background: "#fcfbf8",
                        boxSizing: "border-box",
                        fontSize: "15px",
                        outline: "none",
                      }}
                    />
                  </div>

                  <div>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "8px",
                        fontWeight: "700",
                        color: "#374151",
                        fontSize: "14px",
                      }}
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      style={{
                        width: "100%",
                        padding: "14px 14px",
                        borderRadius: "14px",
                        border: "1px solid #ddd6ca",
                        background: "#fcfbf8",
                        boxSizing: "border-box",
                        fontSize: "15px",
                        outline: "none",
                      }}
                    />
                  </div>

                  <div>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "8px",
                        fontWeight: "700",
                        color: "#374151",
                        fontSize: "14px",
                      }}
                    >
                      Phone Number
                    </label>
                    <input
                      type="text"
                      name="phone"
                      placeholder="Enter your phone"
                      value={formData.phone}
                      onChange={handleChange}
                      style={{
                        width: "100%",
                        padding: "14px 14px",
                        borderRadius: "14px",
                        border: "1px solid #ddd6ca",
                        background: "#fcfbf8",
                        boxSizing: "border-box",
                        fontSize: "15px",
                        outline: "none",
                      }}
                    />
                  </div>

                  <div>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "8px",
                        fontWeight: "700",
                        color: "#374151",
                        fontSize: "14px",
                      }}
                    >
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      placeholder="Enter subject"
                      value={formData.subject}
                      onChange={handleChange}
                      style={{
                        width: "100%",
                        padding: "14px 14px",
                        borderRadius: "14px",
                        border: "1px solid #ddd6ca",
                        background: "#fcfbf8",
                        boxSizing: "border-box",
                        fontSize: "15px",
                        outline: "none",
                      }}
                    />
                  </div>

                  <div style={{ gridColumn: "span 2" }}>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "8px",
                        fontWeight: "700",
                        color: "#374151",
                        fontSize: "14px",
                      }}
                    >
                      Message
                    </label>
                    <textarea
                      name="message"
                      placeholder="Write your message..."
                      value={formData.message}
                      onChange={handleChange}
                      rows="6"
                      style={{
                        width: "100%",
                        padding: "14px 14px",
                        borderRadius: "14px",
                        border: "1px solid #ddd6ca",
                        background: "#fcfbf8",
                        boxSizing: "border-box",
                        fontSize: "15px",
                        outline: "none",
                        resize: "vertical",
                      }}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  style={{
                    marginTop: "18px",
                    width: "100%",
                    background: "#f4cd19",
                    color: "#111",
                    border: "none",
                    padding: "15px 18px",
                    borderRadius: "16px",
                    fontWeight: "800",
                    fontSize: "16px",
                    cursor: "pointer",
                    boxShadow: "0 12px 24px rgba(244,205,25,0.22)",
                  }}
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* map */}
            <div
              style={{
                background: "#ffffff",
                border: "1px solid #eee6dc",
                borderRadius: "28px",
                padding: "18px",
                boxShadow: "0 14px 32px rgba(0,0,0,0.05)",
              }}
            >
              <div style={{ marginBottom: "14px" }}>
                <h3
                  style={{
                    margin: "0 0 6px",
                    fontSize: "24px",
                    fontWeight: "800",
                    color: "#1f2937",
                  }}
                >
                  Find Us on Map
                </h3>
                <p
                  style={{
                    margin: 0,
                    color: "#6b7280",
                    fontSize: "14px",
                  }}
                >
                  Visit our location directly.
                </p>
              </div>

              <div
                style={{
                  borderRadius: "22px",
                  overflow: "hidden",
                  border: "1px solid #eee6dc",
                }}
              >
                <iframe
                  title="Monsoon Location"
                  src="https://www.google.com/maps?q=336%20Essex%20Road,%20Islington,%20London%20N1%203PB&output=embed"
                  width="100%"
                  height="320"
                  style={{ border: 0, display: "block" }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>
        {`
          @media (max-width: 900px) {
            .contact-grid {
              grid-template-columns: 1fr !important;
            }
          }

          @media (max-width: 640px) {
            .contact-form-grid {
              grid-template-columns: 1fr !important;
            }

            .contact-form-grid > div[style*="grid-column: span 2"] {
              grid-column: span 1 !important;
            }
          }
        `}
      </style>
    </div>
  );
}