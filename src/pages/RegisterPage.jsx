import React, { useState } from "react";
import AuthForm from "../components/AuthForm/AuthForm";
import { registerUser } from '../utils/api';
import { useNavigate } from "react-router-dom";

function RegisterPage() {
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const handleRegister = async (values) => {
        setLoading(true);
        try {
            const { email, password, confirmPassword } = values;

            if (password !== confirmPassword) {
                alert("Mật khẩu và xác nhận mật khẩu không khớp!");
                setLoading(false);
                return;
            }

            const response = await registerUser({ email, password });

            alert(response.data.message || "Đăng ký thành công! Vui lòng kiểm tra email.");
            navigate("/register");

        } catch (err) {
            console.error(err);
            alert(err.response?.data?.error || "Đăng ký thất bại, vui lòng thử lại.");
        } finally {
            setLoading(false);
        }
    };

    return <AuthForm mode="register" onSubmit={handleRegister} loading={loading} />;
}

export default RegisterPage;
