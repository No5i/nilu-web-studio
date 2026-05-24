export default function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to bottom right, #2e1065, #000000, #831843)",
        color: "white",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* HERO SECTION */}
      <section
        style={{
          padding: "80px 20px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            maxWidth: "1000px",
            margin: "0 auto",
          }}
        >
          <div
            style={{
              display: "inline-block",
              padding: "10px 20px",
              borderRadius: "999px",
              backgroundColor: "rgba(236,72,153,0.2)",
              border: "1px solid #ec4899",
              color: "#f9a8d4",
              marginBottom: "25px",
              fontSize: "14px",
            }}
          >
            Creative • Modern • Affordable
          </div>

          <h1
            style={{
              fontSize: "70px",
              fontWeight: "900",
              marginBottom: "20px",
            }}
          >
            NILU WEB STUDIO
          </h1>

          <p
            style={{
              fontSize: "24px",
              color: "#d1d5db",
              maxWidth: "700px",
              margin: "0 auto 40px",
            }}
          >
            We create stunning websites for businesses, brands, online stores,
            portfolios and entrepreneurs.
          </p>

          <div
            style={{
              display: "flex",
              gap: "20px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <a
              href="https://wa.me/27631718051"
              style={{
                backgroundColor: "#ec4899",
                color: "white",
                padding: "15px 35px",
                borderRadius: "16px",
                textDecoration: "none",
                fontWeight: "bold",
                fontSize: "18px",
              }}
            >
              WhatsApp Us
            </a>

            <a
              href="mailto:niluwebstudio@gmail.com"
              style={{
                border: "1px solid white",
                color: "white",
                padding: "15px 35px",
                borderRadius: "16px",
                textDecoration: "none",
                fontWeight: "bold",
                fontSize: "18px",
              }}
            >
              Email Us
            </a>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section
        style={{
          padding: "60px 20px",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
          }}
        >
          <h2
            style={{
              textAlign: "center",
              fontSize: "45px",
              fontWeight: "bold",
              marginBottom: "15px",
            }}
          >
            Our Services
          </h2>

          <p
            style={{
              textAlign: "center",
              color: "#d1d5db",
              fontSize: "18px",
              marginBottom: "50px",
            }}
          >
            Professional web solutions for modern businesses.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "25px",
            }}
          >
            <div
              style={{
                backgroundColor: "rgba(255,255,255,0.1)",
                padding: "35px",
                borderRadius: "25px",
              }}
            >
              <h3
                style={{
                  color: "#f472b6",
                  fontSize: "28px",
                  marginBottom: "15px",
                }}
              >
                Business Websites
              </h3>

              <p style={{ color: "#d1d5db" }}>
                Professional websites designed to grow your business online.
              </p>
            </div>

            <div
              style={{
                backgroundColor: "rgba(255,255,255,0.1)",
                padding: "35px",
                borderRadius: "25px",
              }}
            >
              <h3
                style={{
                  color: "#f472b6",
                  fontSize: "28px",
                  marginBottom: "15px",
                }}
              >
                Online Stores
              </h3>

              <p style={{ color: "#d1d5db" }}>
                Beautiful e-commerce websites to sell products online.
              </p>
            </div>

            <div
              style={{
                backgroundColor: "rgba(255,255,255,0.1)",
                padding: "35px",
                borderRadius: "25px",
              }}
            >
              <h3
                style={{
                  color: "#f472b6",
                  fontSize: "28px",
                  marginBottom: "15px",
                }}
              >
                Portfolio Websites
              </h3>

              <p style={{ color: "#d1d5db" }}>
                Showcase your work professionally and attract more clients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section
        style={{
          padding: "70px 20px",
          backgroundColor: "rgba(0,0,0,0.3)",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
          }}
        >
          <h2
            style={{
              textAlign: "center",
              fontSize: "45px",
              fontWeight: "bold",
              marginBottom: "15px",
            }}
          >
            Website Packages
          </h2>

          <p
            style={{
              textAlign: "center",
              color: "#d1d5db",
              marginBottom: "50px",
            }}
          >
            Affordable packages for startups and businesses.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "30px",
            }}
          >
            {/* STARTER */}
            <div
              style={{
                backgroundColor: "rgba(255,255,255,0.1)",
                padding: "35px",
                borderRadius: "25px",
              }}
            >
              <h3 style={{ fontSize: "30px" }}>Starter</h3>

              <h1
                style={{
                  fontSize: "55px",
                  margin: "20px 0",
                }}
              >
                R999
              </h1>

              <ul
                style={{
                  lineHeight: "2",
                  color: "#d1d5db",
                }}
              >
                <li>1-Page Website</li>
                <li>Mobile Friendly</li>
                <li>Contact Form</li>
                <li>Basic Design</li>
              </ul>
            </div>

            {/* BUSINESS */}
            <div
              style={{
                backgroundColor: "#ec4899",
                color: "black",
                padding: "35px",
                borderRadius: "25px",
              }}
            >
              <div
                style={{
                  backgroundColor: "black",
                  color: "white",
                  display: "inline-block",
                  padding: "8px 15px",
                  borderRadius: "999px",
                  marginBottom: "20px",
                  fontSize: "14px",
                  fontWeight: "bold",
                }}
              >
                MOST POPULAR
              </div>

              <h3 style={{ fontSize: "30px" }}>Business Pro</h3>

              <h1
                style={{
                  fontSize: "55px",
                  margin: "20px 0",
                }}
              >
                R2499
              </h1>

              <ul
                style={{
                  lineHeight: "2",
                }}
              >
                <li>Up to 5 Pages</li>
                <li>Modern Premium Design</li>
                <li>WhatsApp Integration</li>
                <li>SEO Setup</li>
                <li>Fast Delivery</li>
              </ul>
            </div>

            {/* ECOM */}
            <div
              style={{
                backgroundColor: "rgba(255,255,255,0.1)",
                padding: "35px",
                borderRadius: "25px",
              }}
            >
              <h3 style={{ fontSize: "30px" }}>E-Commerce</h3>

              <h1
                style={{
                  fontSize: "55px",
                  margin: "20px 0",
                }}
              >
                R4999
              </h1>

              <ul
                style={{
                  lineHeight: "2",
                  color: "#d1d5db",
                }}
              >
                <li>Online Store</li>
                <li>Payment Integration</li>
                <li>Product Uploads</li>
                <li>Premium Design</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        style={{
          padding: "70px 20px",
        }}
      >
        <div
          style={{
            maxWidth: "700px",
            margin: "0 auto",
            backgroundColor: "white",
            color: "black",
            padding: "50px",
            borderRadius: "30px",
            textAlign: "center",
          }}
        >
          <h2
            style={{
              fontSize: "45px",
              marginBottom: "30px",
            }}
          >
            Contact Us
          </h2>

          <div
            style={{
              backgroundColor: "#fdf2f8",
              padding: "20px",
              borderRadius: "20px",
              marginBottom: "20px",
            }}
          >
            <h3>Email</h3>
            <p>niluwebstudio@gmail.com</p>
          </div>

          <div
            style={{
              backgroundColor: "#fdf2f8",
              padding: "20px",
              borderRadius: "20px",
            }}
          >
            <h3>Call / WhatsApp</h3>
            <p>063 171 8051</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          textAlign: "center",
          padding: "30px",
          borderTop: "1px solid rgba(255,255,255,0.1)",
          color: "#9ca3af",
        }}
      >
        <h3
          style={{
            color: "white",
            fontSize: "30px",
            marginBottom: "10px",
          }}
        >
          Nilu Web Studio
        </h3>

        <p>niluwebstudio@gmail.com</p>
        <p>063 171 8051</p>

        <p style={{ marginTop: "20px", fontSize: "14px" }}>
          © 2026 Nilu Web Studio. All rights reserved.
        </p>
      </footer>
    </div>
  )
}