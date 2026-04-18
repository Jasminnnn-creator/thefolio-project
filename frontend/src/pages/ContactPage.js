import React, { useState } from "react";
import axios from "axios";
import "../index.css";

function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  // Validation
  const validateName = (name) => /^[a-zA-Z\s]{2,}$/.test(name.trim());
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validateMessage = (message) => message.trim().length >= 10;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({ ...form, [name]: value });

    let errorMsg = "";

    if (name === "name" && !validateName(value)) {
      errorMsg = "Please enter a valid name.";
    }

    if (name === "email" && !validateEmail(value)) {
      errorMsg = "Please enter a valid email.";
    }

    if (name === "message" && !validateMessage(value)) {
      errorMsg = "Message must be at least 10 characters.";
    }

    setErrors({ ...errors, [name]: errorMsg });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate
    if (
      !validateName(form.name) ||
      !validateEmail(form.email) ||
      !validateMessage(form.message)
    ) {
      setSubmitStatus({
        type: "error",
        text: "Please fix the errors before submitting.",
      });
      return;
    }

    if (!window.confirm("Are you sure you want to submit this form?")) return;

    setLoading(true);
    setSubmitStatus(null);

    try {
      // ✅ FIXED ENDPOINT
      const API_ENDPOINT = "http://localhost:5000/api/contact";

      await axios.post(API_ENDPOINT, {
        name: form.name,
        email: form.email,
        message: form.message,
      });

      setSubmitStatus({
        type: "success",
        text: "✅ Message sent successfully!",
      });

      setForm({ name: "", email: "", message: "" });
      setErrors({});
    } catch (error) {
      console.error("Submission error:", error);

      setSubmitStatus({
        type: "error",
        text:
          error.response?.data?.message ||
          "❌ Failed to send message. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <main>
        <section>
          <div className="section-header">
            <h1>Contact</h1>
          </div>

          <div className="form-container">
            <form onSubmit={handleSubmit}>
              {submitStatus && (
                <div className={`status-message ${submitStatus.type}`}>
                  {submitStatus.text}
                </div>
              )}

              <div className="form-group">
                <label>Name:</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  disabled={loading}
                />
                <span className="error-message">{errors.name}</span>
              </div>

              <div className="form-group">
                <label>Email:</label>
                <input
                  type="email"
                  name="email"
                  placeholder="email@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                  disabled={loading}
                />
                <span className="error-message">{errors.email}</span>
              </div>

              <div className="form-group">
                <label>Message:</label>
                <textarea
                  name="message"
                  placeholder="Your message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  disabled={loading}
                />
                <span className="error-message">{errors.message}</span>
              </div>

              <div className="form-actions">
                <button type="submit" disabled={loading}>
                  {loading ? "Sending..." : "Submit"}
                </button>
              </div>
            </form>
          </div>
        </section>

        <section>
          <div className="section-content">
            <h2>Helpful Resources</h2>

            <div className="table-wrapper">
              <table border="1">
                <thead>
                  <tr>
                    <th>Resource Name</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Verse Daily</td>
                    <td>Republishes one new poem a day from literary journals.</td>
                  </tr>
                  <tr>
                    <td>Poets.org (Academy of American Poets)</td>
                    <td>
                      Offers thousands of poems, poet biographies, and audio recordings.
                    </td>
                  </tr>
                  <tr>
                    <td>Poetry Foundation</td>
                    <td>
                      Features a poetry tool to browse by poet, subject, or style,
                      plus audio, video, and articles.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-content">
          <p>Contact: jascampos@gmail.com | &copy; 2026 My Portfolio</p>
        </div>
      </footer>
    </>
  );
}

export default ContactPage;