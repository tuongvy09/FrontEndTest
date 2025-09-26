import React, { useState } from "react";
import AuthForm from "../components/AuthForm/AuthForm";
import { login } from "../utils/api";
import {useNavigate } from "react-router-dom";

function LoginPage() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const handleLogin = async (values) => {
        setLoading(true);
        try {
            console.log("Dữ liệu:", values)
            const res = await login(values);

            localStorage.setItem("user", JSON.stringify(res.data.user));
            localStorage.setItem("accessToken", res.data.accessToken);
            localStorage.setItem("refreshToken", res.data.refreshToken);

            alert(`Đăng nhập thành công!\nEmail: ${res.data.user.email}`);
            navigate("/home");

        } catch (err) {
            alert(`Đăng nhập thất bại: ${err.error || "Lỗi server"}`);
            console.error("Login lỗi:", err);
        } finally {
            setLoading(false);
        }
    };

    return <AuthForm mode="login" loading={loading} onSubmit={handleLogin} />;
}

export default LoginPage;
