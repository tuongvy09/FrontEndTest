import React from "react";
import { Form, Input, Button, Typography } from "antd";
import { useNavigate } from "react-router-dom";
import "./AuthForm.css";

const { Title, Text } = Typography;

function AuthForm({ mode, onSubmit, loading }) {
  const [form] = Form.useForm();
  const navigate = useNavigate();

  return (
    <div className="auth-container">
      <div className="auth-box">
        <Title level={3} className="auth-title">
          {mode === "login" ? "Đăng nhập" : "Đăng ký"}
        </Title>

        <Form form={form} layout="vertical" onFinish={onSubmit}>
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Vui lòng nhập email" },
              { type: "email", message: "Email không hợp lệ" },
            ]}
          >
            <Input placeholder="Nhập email" size="large" />
          </Form.Item>

          <Form.Item
            label="Mật khẩu"
            name="password"
            rules={[{ required: true, message: "Vui lòng nhập mật khẩu" }]}
          >
            <Input.Password placeholder="Nhập mật khẩu" size="large" />
          </Form.Item>

          {mode === "register" && (
            <Form.Item
              label="Xác nhận mật khẩu"
              name="confirmPassword"
              dependencies={["password"]}
              rules={[
                { required: true, message: "Vui lòng nhập lại mật khẩu" },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue("password") === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error("Mật khẩu không khớp"));
                  },
                }),
              ]}
            >
              <Input.Password placeholder="Nhập lại mật khẩu" size="large" />
            </Form.Item>
          )}

          <Form.Item>
            <Button type="primary" htmlType="submit" block size="large" loading={loading}>
              {mode === "login" ? "Đăng nhập" : "Đăng ký"}
            </Button>
          </Form.Item>
        </Form>

        {/* Link chuyển form */}
        <div style={{ textAlign: "center", marginTop: 16 }}>
          {mode === "login" ? (
            <Text>
              Chưa có tài khoản?{" "}
              <span className="auth-link" onClick={() => navigate("/register")}>
                Đăng ký
              </span>
            </Text>
          ) : (
            <Text>
              Đã có tài khoản?{" "}
              <span className="auth-link" onClick={() => navigate("/login")}>
                Đăng nhập
              </span>
            </Text>
          )}
        </div>
      </div>
    </div>
  );
}

export default AuthForm;
