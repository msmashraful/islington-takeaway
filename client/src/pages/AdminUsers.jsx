import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

const API_URL = import.meta.env.VITE_API_BASE_URL;

export default function AdminUsers() {
  const { token } = useAuth();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [emailModal, setEmailModal] = useState(false);
  const [smsModal, setSmsModal] = useState(false);

  const [sending, setSending] = useState(false);
  const [sendingSms, setSendingSms] = useState(false);

  const [emailData, setEmailData] = useState({
    subject: "",
    message: "",
  });

  const [smsData, setSmsData] = useState({
    message: "",
  });

  const fetchUsers = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/admin/users`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setUsers(res.data);
    } catch (error) {
      console.error("Failed to load users:", error);
      alert(error.response?.data?.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchUsers();
  }, [token]);

  const subscribedUsers = users.filter(
    (user) => user.email && user.email_consent === 1
  );

  const smsSubscribedUsers = users.filter(
    (user) => user.phone && user.sms_consent === 1
  );

  const handleSendBulkEmail = async () => {
    if (!emailData.subject.trim() || !emailData.message.trim()) {
      alert("Please enter subject and message");
      return;
    }

    const confirmed = window.confirm(
      `Send this email to ${subscribedUsers.length} subscribed customer(s)?`
    );

    if (!confirmed) return;

    try {
      setSending(true);

      const res = await axios.post(
        `${API_URL}/api/admin/users/send-bulk-email`,
        {
          subject: emailData.subject,
          message: emailData.message,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert(res.data.message || "Email sent successfully");
      setEmailModal(false);
      setEmailData({ subject: "", message: "" });
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to send email");
    } finally {
      setSending(false);
    }
  };

  const handleSendBulkSMS = async () => {
    if (!smsData.message.trim()) {
      alert("Please enter SMS message");
      return;
    }

    const confirmed = window.confirm(
      `Send this SMS to ${smsSubscribedUsers.length} subscribed customer(s)?`
    );

    if (!confirmed) return;

    try {
      setSendingSms(true);

      const res = await axios.post(
        `${API_URL}/api/admin/users/send-bulk-sms`,
        {
          message: smsData.message,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert(res.data.message || "SMS sent successfully");
      setSmsModal(false);
      setSmsData({ message: "" });
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to send SMS");
    } finally {
      setSendingSms(false);
    }
  };

  if (loading) {
    return (
      <div style={pageStyle}>
        <div style={loadingCard}>Loading customers...</div>
      </div>
    );
  }

  return (
    <div style={pageStyle}>
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <div style={topBarStyle}>
          <div>
            <h1 style={titleStyle}>
              All <span style={{ color: "#ef6a63" }}>Customers</span>
            </h1>
            <p style={subtitleStyle}>
              View customer profiles, contact details, and send promotional email or SMS campaigns.
            </p>
          </div>

          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <button
              onClick={() => setEmailModal(true)}
              disabled={subscribedUsers.length === 0}
              style={{
                ...primaryButton,
                opacity: subscribedUsers.length === 0 ? 0.6 : 1,
                cursor: subscribedUsers.length === 0 ? "not-allowed" : "pointer",
              }}
            >
              Send Bulk Email
            </button>

            <button
              onClick={() => setSmsModal(true)}
              disabled={smsSubscribedUsers.length === 0}
              style={{
                ...primaryButton,
                background: "#111827",
                color: "#fff",
                opacity: smsSubscribedUsers.length === 0 ? 0.6 : 1,
                cursor:
                  smsSubscribedUsers.length === 0 ? "not-allowed" : "pointer",
                boxShadow: "0 12px 24px rgba(17,24,39,0.18)",
              }}
            >
              Send Bulk SMS
            </button>
          </div>
        </div>

        <div style={statsGrid}>
          <div style={statCard}>
            <span style={statLabel}>Total Customers</span>
            <strong style={statValue}>{users.length}</strong>
          </div>

          <div style={statCard}>
            <span style={statLabel}>Email Subscribers</span>
            <strong style={statValue}>{subscribedUsers.length}</strong>
          </div>

          <div style={statCard}>
            <span style={statLabel}>SMS Subscribers</span>
            <strong style={statValue}>{smsSubscribedUsers.length}</strong>
          </div>

          <div style={statCard}>
            <span style={statLabel}>Without Email Consent</span>
            <strong style={statValue}>
              {users.length - subscribedUsers.length}
            </strong>
          </div>
        </div>

        <div style={tableWrap}>
          <table style={tableStyle}>
            <thead>
              <tr style={theadRow}>
                <th style={thStyle}>Name</th>
                <th style={thStyle}>Email</th>
                <th style={thStyle}>Phone</th>
                <th style={thStyle}>House No</th>
                <th style={thStyle}>Post Code</th>
                <th style={thStyle}>Address</th>
                <th style={thStyle}>Email Consent</th>
                <th style={thStyle}>SMS Consent</th>
                <th style={thStyle}>Joined</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr key={user.id} style={trStyle}>
                  <td style={tdStyle}>{user.name || "-"}</td>
                  <td style={tdStyle}>{user.email || "-"}</td>
                  <td style={tdStyle}>{user.phone || "-"}</td>
                  <td style={tdStyle}>{user.house_no || "-"}</td>
                  <td style={tdStyle}>{user.post_code || "-"}</td>
                  <td style={tdStyle}>{user.default_address || "-"}</td>

                  <td style={tdStyle}>
                    {user.email_consent === 1 ? (
                      <span style={yesBadge}>Yes</span>
                    ) : (
                      <span style={noBadge}>No</span>
                    )}
                  </td>

                  <td style={tdStyle}>
                    {user.sms_consent === 1 ? (
                      <span style={yesBadge}>Yes</span>
                    ) : (
                      <span style={noBadge}>No</span>
                    )}
                  </td>

                  <td style={tdStyle}>
                    {user.created_at
                      ? new Date(user.created_at).toLocaleDateString()
                      : "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {emailModal && (
        <div style={modalOverlay}>
          <div style={modalBox}>
            <div style={{ marginBottom: "18px" }}>
              <h2 style={modalTitle}>Send Bulk Email</h2>
              <p style={modalText}>
                This email will be sent only to customers who agreed to receive promotional emails.
              </p>
            </div>

            <div style={noticeBox}>
              Email subscribers selected: <strong>{subscribedUsers.length}</strong>
            </div>

            <label style={labelStyle}>Email Subject</label>
            <input
              type="text"
              placeholder="e.g. Weekend Special Offer"
              value={emailData.subject}
              onChange={(e) =>
                setEmailData((prev) => ({ ...prev, subject: e.target.value }))
              }
              style={inputStyle}
            />

            <label style={labelStyle}>Email Message</label>
            <textarea
              placeholder="Write your offer or update message here..."
              value={emailData.message}
              onChange={(e) =>
                setEmailData((prev) => ({ ...prev, message: e.target.value }))
              }
              rows="7"
              style={{ ...inputStyle, resize: "vertical" }}
            />

            <div style={buttonRow}>
              <button
                onClick={() => setEmailModal(false)}
                disabled={sending}
                style={cancelButton}
              >
                Cancel
              </button>

              <button
                onClick={handleSendBulkEmail}
                disabled={sending}
                style={primaryButton}
              >
                {sending ? "Sending..." : "Send Email"}
              </button>
            </div>
          </div>
        </div>
      )}

      {smsModal && (
        <div style={modalOverlay}>
          <div style={modalBox}>
            <div style={{ marginBottom: "18px" }}>
              <h2 style={modalTitle}>Send Bulk SMS</h2>
              <p style={modalText}>
                This SMS will be sent only to customers who agreed to receive SMS marketing updates.
              </p>
            </div>

            <div style={noticeBox}>
              SMS subscribers selected: <strong>{smsSubscribedUsers.length}</strong>
            </div>

            <label style={labelStyle}>SMS Message</label>
            <textarea
              placeholder="Write short SMS message here..."
              value={smsData.message}
              onChange={(e) =>
                setSmsData((prev) => ({ ...prev, message: e.target.value }))
              }
              rows="5"
              maxLength="300"
              style={{ ...inputStyle, resize: "vertical" }}
            />

            <p style={{ color: "#6b7280", fontSize: "13px", marginTop: "8px" }}>
              {smsData.message.length}/300 characters
            </p>

            <div style={buttonRow}>
              <button
                onClick={() => setSmsModal(false)}
                disabled={sendingSms}
                style={cancelButton}
              >
                Cancel
              </button>

              <button
                onClick={handleSendBulkSMS}
                disabled={sendingSms}
                style={{
                  ...primaryButton,
                  background: "#111827",
                  color: "#fff",
                  boxShadow: "0 12px 24px rgba(17,24,39,0.18)",
                }}
              >
                {sendingSms ? "Sending..." : "Send SMS"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const pageStyle = {
  minHeight: "100vh",
  background: "#f8f7f2",
  padding: "40px 16px 60px",
};

const loadingCard = {
  background: "#fff",
  padding: "28px",
  borderRadius: "20px",
  maxWidth: "400px",
  margin: "100px auto",
  textAlign: "center",
  fontWeight: "700",
};

const topBarStyle = {
  display: "flex",
  justifyContent: "space-between",
  gap: "20px",
  alignItems: "center",
  flexWrap: "wrap",
  marginBottom: "24px",
};

const titleStyle = {
  margin: "0 0 8px",
  fontSize: "clamp(34px, 6vw, 54px)",
  fontWeight: "900",
  color: "#1f2937",
};

const subtitleStyle = {
  margin: 0,
  color: "#6b7280",
  fontSize: "16px",
  lineHeight: 1.7,
};

const primaryButton = {
  background: "#f4cd19",
  color: "#111",
  border: "none",
  borderRadius: "14px",
  padding: "14px 22px",
  fontWeight: "900",
  fontSize: "15px",
  cursor: "pointer",
  boxShadow: "0 12px 24px rgba(244,205,25,0.22)",
};

const statsGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
  gap: "18px",
  marginBottom: "24px",
};

const statCard = {
  background: "#fff",
  border: "1px solid #eee6dc",
  borderRadius: "20px",
  padding: "20px",
  boxShadow: "0 10px 28px rgba(0,0,0,0.04)",
};

const statLabel = {
  display: "block",
  color: "#6b7280",
  fontSize: "14px",
  fontWeight: "700",
  marginBottom: "8px",
};

const statValue = {
  fontSize: "34px",
  color: "#1f2937",
};

const tableWrap = {
  overflowX: "auto",
  background: "#fff",
  borderRadius: "24px",
  padding: "20px",
  border: "1px solid #eee6dc",
  boxShadow: "0 14px 34px rgba(0,0,0,0.05)",
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  minWidth: "1100px",
};

const theadRow = {
  background: "#f4cd19",
};

const thStyle = {
  padding: "16px 14px",
  textAlign: "left",
  color: "#111",
  fontWeight: "900",
  fontSize: "14px",
};

const trStyle = {
  borderBottom: "1px solid #eee6dc",
};

const tdStyle = {
  padding: "16px 14px",
  color: "#374151",
  fontSize: "14px",
  verticalAlign: "top",
};

const yesBadge = {
  background: "#dcfce7",
  color: "#166534",
  padding: "6px 10px",
  borderRadius: "999px",
  fontWeight: "800",
  fontSize: "12px",
};

const noBadge = {
  background: "#fee2e2",
  color: "#991b1b",
  padding: "6px 10px",
  borderRadius: "999px",
  fontWeight: "800",
  fontSize: "12px",
};

const modalOverlay = {
  position: "fixed",
  inset: 0,
  background: "rgba(17,24,39,0.55)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "18px",
  zIndex: 9999,
};

const modalBox = {
  width: "100%",
  maxWidth: "620px",
  background: "#fff",
  borderRadius: "24px",
  padding: "26px",
  boxShadow: "0 24px 60px rgba(0,0,0,0.25)",
};

const modalTitle = {
  margin: "0 0 8px",
  fontSize: "28px",
  fontWeight: "900",
  color: "#1f2937",
};

const modalText = {
  margin: 0,
  color: "#6b7280",
  lineHeight: 1.7,
};

const noticeBox = {
  background: "#f8f7f2",
  border: "1px solid #eee6dc",
  borderRadius: "14px",
  padding: "13px 15px",
  marginBottom: "18px",
  color: "#374151",
};

const labelStyle = {
  display: "block",
  marginBottom: "8px",
  marginTop: "14px",
  fontWeight: "800",
  color: "#374151",
  fontSize: "14px",
};

const inputStyle = {
  width: "100%",
  padding: "14px",
  borderRadius: "14px",
  border: "1px solid #ddd6ca",
  outline: "none",
  background: "#fcfbf8",
  fontSize: "15px",
  boxSizing: "border-box",
};

const buttonRow = {
  display: "flex",
  justifyContent: "flex-end",
  gap: "12px",
  marginTop: "22px",
};

const cancelButton = {
  background: "#fff",
  color: "#374151",
  border: "1px solid #ddd6ca",
  borderRadius: "14px",
  padding: "14px 22px",
  fontWeight: "800",
  cursor: "pointer",
};