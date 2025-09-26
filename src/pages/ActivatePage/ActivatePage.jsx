import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { activate } from "../../utils/api";
import "./ActivatePage.css";

function ActivatePage() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleActivate = async () => {
    setLoading(true);
    try {
      const data = await activate(token);
      setMessage(data.message);
      setSuccess(true);

      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setMessage(err?.error || "Kích hoạt thất bại!");
      setSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="activate-container">
      <div className="activate-box">
        <h2 className={success ? "success" : "error"}>
          {message || "Vui lòng xác nhận email của bạn"}
        </h2>

        {!success && (
          <div className="btn-group">
            <button
              className="activate-btn"
              onClick={handleActivate}
              disabled={loading}
            >
              {loading ? "Đang xác nhận..." : "Xác nhận email"}
            </button>

            <Link to="/register" className="back-link">
              Quay về đăng ký
            </Link>
          </div>
        )}

        {success && (
          <p>Bạn sẽ được chuyển đến trang đăng nhập trong giây lát...</p>
        )}
      </div>
    </div>
  );
}

export default ActivatePage;
