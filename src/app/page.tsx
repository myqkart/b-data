"use client";

import React from "react";

export default function Home() {
  const handlePrint = async () => {
    if (typeof window !== "undefined") {
      const element = document.querySelector(".page") as HTMLElement;
      if (element) {
        // Dynamically import html2pdf.js to avoid SSR errors
        const html2pdf = (await import("html2pdf.js")).default;
        
        const opt = {
          margin: 0,
          filename: "Kamlesh_Mundel_Biodata.pdf",
          image: { type: "jpeg" as const, quality: 0.98 },
          html2canvas: {
            scale: 2.5,
            useCORS: true,
            onclone: (clonedDoc: Document) => {
              clonedDoc.body.classList.add("pdf-mode-active");
            }
          },
          jsPDF: { unit: "mm", format: "a4", orientation: "portrait" }
        };
        
        (html2pdf() as any).from(element).set(opt).save();
      }
    }
  };

  const handleShare = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: "Kamlesh Mundel — Marriage Biodata",
          text: "Check out the marriage biodata of Kamlesh Mundel.",
          url: window.location.href,
        });
      } catch (error) {
        console.error("Error sharing:", error);
      }
    } else {
      try {
        await navigator.clipboard.writeText(window.location.href);
        alert("Link copied to clipboard!");
      } catch (err) {
        console.error("Could not copy link: ", err);
      }
    }
  };

  return (
    <>
      <div className="floating-actions">
        <button className="btn-floating btn-share" onClick={handleShare} title="Share Link">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="18" cy="5" r="3" />
            <circle cx="6" cy="12" r="3" />
            <circle cx="18" cy="19" r="3" />
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
          </svg>
        </button>
        <button className="btn-floating" onClick={handlePrint} title="Download PDF">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
        </button>
      </div>

      <main className="site-container">
        <div className="page">
          {/* HERO */}
          <div className="hero">
            <div className="blob blob-1"></div>
            <div className="blob blob-2"></div>
            <div className="hero-inner">
              <span className="eyebrow">Marriage Biodata</span>
              <h1 className="name">Kamlesh Mundel</h1>
              <div className="tagline">
                Software Engineer, Ahmedabad · Dadhich Brahman · Mithun (Gemini)
              </div>
            </div>
          </div>

          {/* STATS */}
          <div className="stats animate-fade-in stagger-1">
            <div className="stat">
              <div className="stat-value">5'8"</div>
              <div className="stat-label">Height</div>
            </div>
            <div className="stat">
              <div className="stat-value">B.Tech</div>
              <div className="stat-label">Education</div>
            </div>
            <div className="stat">
              <div className="stat-value">Hindu</div>
              <div className="stat-label">Religion</div>
            </div>
            <div className="stat">
              <div className="stat-value">02.01.99</div>
              <div className="stat-label">Born</div>
            </div>
          </div>

          {/* BODY */}
          <div className="body-content">
            <div className="section animate-fade-in stagger-2">
              <div className="section-title">
                <span className="section-dot"></span>
                <h2>Personal Details</h2>
              </div>
              <div className="grid2">
                <div className="card">
                  <h3>Birth Details</h3>
                  <dl>
                    <div className="row">
                      <dt>Date of Birth</dt>
                      <dd>02 January 1999</dd>
                    </div>
                    <div className="row">
                      <dt>Time of Birth</dt>
                      <dd>11:10 AM</dd>
                    </div>
                    <div className="row">
                      <dt>Place of Birth</dt>
                      <dd>Ajmer, Rajasthan</dd>
                    </div>
                    <div className="row">
                      <dt>Rashi</dt>
                      <dd>Mithun (Gemini)</dd>
                    </div>
                  </dl>
                </div>
                <div className="card">
                  <h3>Community</h3>
                  <dl>
                    <div className="row">
                      <dt>Religion</dt>
                      <dd>Hindu</dd>
                    </div>
                    <div className="row">
                      <dt>Caste</dt>
                      <dd>Dadhich Brahman</dd>
                    </div>
                    <div className="row">
                      <dt>Gotra</dt>
                      <dd>Kavchas</dd>
                    </div>
                    <div className="row">
                      <dt>Height</dt>
                      <dd>5 ft 8 in</dd>
                    </div>
                  </dl>
                </div>
                <div className="card">
                  <h3>Education</h3>
                  <dl>
                    <div className="row">
                      <dt>Qualification</dt>
                      <dd>B.Tech (Graduate)</dd>
                    </div>
                    <div className="row">
                      <dt>College</dt>
                      <dd>Jodhpur Institute of Engineering &amp; Technology</dd>
                    </div>
                  </dl>
                </div>
                <div className="card">
                  <h3>Career</h3>
                  <dl>
                    <div className="row">
                      <dt>Occupation</dt>
                      <dd>Software Engineer</dd>
                    </div>
                    <div className="row">
                      <dt>Location</dt>
                      <dd>Ahmedabad, Gujarat</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>

            <div className="section animate-fade-in stagger-3">
              <div className="section-title">
                <span className="section-dot"></span>
                <h2>Family Details</h2>
              </div>
              <div className="family-grid">
                <div className="family-card">
                  <div className="family-tag tag-purple">Father</div>
                  <div className="family-name">Girdhar Gopal Mundel</div>
                  <div className="family-sub">B.Com · LIC Agent</div>
                </div>
                <div className="family-card">
                  <div className="family-tag tag-pink">Mother</div>
                  <div className="family-name">Gayatri Devi</div>
                  <div className="family-sub">Kaslya-Vyas · Homemaker</div>
                </div>
                <div className="family-card">
                  <div className="family-tag tag-blue">Siblings</div>
                  <div className="family-name">3 Brothers, 0 Sisters</div>
                  <div className="family-sub">
                    Mahesh (B.Tech), Vishnu (M.Sc), Kamlesh (youngest)
                  </div>
                </div>
              </div>
              <div className="grid2" style={{ marginTop: "12px" }}>
                <div className="card">
                  <h3>Paternal Grandparents</h3>
                  <dl>
                    <div className="row">
                      <dt>Dada Ji</dt>
                      <dd>Late Narayanlal Mundel</dd>
                    </div>
                    <div className="row">
                      <dt>Dadi Ji</dt>
                      <dd>Srikanvar Mundel</dd>
                    </div>
                  </dl>
                </div>
                <div className="card">
                  <h3>Maternal Grandparents</h3>
                  <dl>
                    <div className="row">
                      <dt>Nana Ji</dt>
                      <dd>Rameshwar Prasad Vyas (+91 98295 45888)</dd>
                    </div>
                    <div className="row">
                      <dt>Nani Ji</dt>
                      <dd>Pushpa Vyas</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>

            <div className="section animate-fade-in stagger-4" style={{ marginBottom: 0 }}>
              <div className="section-title">
                <span className="section-dot"></span>
                <h2>Contact Details</h2>
              </div>
              <div className="grid2">
                <div className="card">
                  <h3>Phone</h3>
                  <dl>
                    <div className="row">
                      <dt>Kamlesh</dt>
                      <dd>+91 77909 97718</dd>
                    </div>
                    <div className="row">
                      <dt>Girdhar Gopal (Father)</dt>
                      <dd>+91 88758 36398</dd>
                    </div>
                    <div className="row">
                      <dt>Rameshwar Prasad (Nana Ji)</dt>
                      <dd>+91 98295 45888</dd>
                    </div>
                  </dl>
                </div>
                <div className="card">
                  <h3>Address</h3>
                  <dl>
                    <div className="row">
                      <dt>Current</dt>
                      <dd>104, Gokul, Vidhya Nagar, Paota C Road, Jodhpur</dd>
                    </div>
                    <div className="row">
                      <dt>Permanent</dt>
                      <dd>Pathr ka Chowk, Marwar Mundwa, Nagaur</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          {/* FOOTER */}
          <div className="footer-panel animate-fade-in stagger-5">
            <div>
              <div className="label">Contact</div>
              <div className="value">+91 77909 97718 · +91 88758 36398</div>
            </div>
            <div>
              <div className="label">Address</div>
              <div className="value">Jodhpur, Rajasthan</div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
