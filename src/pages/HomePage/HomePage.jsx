import React, { useEffect, useState } from "react";
import { Button, Typography, Card, List, Spin, message } from "antd";
import { useNavigate } from "react-router-dom";
import { getAllUser } from "../../utils/api";
import "./HomePage.css";

const { Title, Text } = Typography;

function HomePage() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));
  const accessToken = localStorage.getItem("accessToken");

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    navigate("/login");
  };

  const fetchUsers = async () => {
  if (!accessToken) return;
  setLoading(true);
  try {
    const res = await getAllUser(); 
    setUsers(res.data.users);
  } catch (error) {
    console.error("Lỗi khi lấy danh sách người dùng:", error);
    message.error("Không thể tải danh sách người dùng");
  } finally {
    setLoading(false);
  }
};


  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="home-container">
      <Card className="home-card" title="Trang Home">
        {user ? (
          <>
            <Title level={4}>Xin chào, {user.fullName || user.email}!</Title>
            <Text>Email: {user.email}</Text>
            <div style={{ marginTop: 16 }}>
              <Button type="primary" onClick={handleLogout} block>
                Logout
              </Button>
            </div>
          </>
        ) : (
          <>
            <Text>Chưa có thông tin người dùng</Text>
            <div style={{ marginTop: 16 }}>
              <Button type="primary" onClick={() => navigate("/login")} block>
                Đăng nhập
              </Button>
            </div>
          </>
        )}
      </Card>

      {/* Card hiển thị danh sách người dùng */}
      <Card className="user-list-card" title="Danh sách tất cả người dùng">
        {loading ? (
          <Spin tip="Đang tải danh sách..." />
        ) : users.length > 0 ? (
          <List
            bordered
            dataSource={users}
            renderItem={(u, index) => (
              <List.Item className="user-list-item">
                <Text strong>{index + 1}. </Text>
                <Text>{u.fullName || u.email}</Text>
                <Text type={u.isActive ? "success" : "danger"}>
                  {u.isActive ? "Active" : "Inactive"}
                </Text>
              </List.Item>
            )}
          />
        ) : (
          <Text>Chưa có người dùng nào</Text>
        )}
      </Card>
    </div>
  );
}

export default HomePage;
