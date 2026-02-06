'use client';

import { useState } from 'react';

interface FormData {
    email: string;
    password: string;
}

interface FormErrors {
    email?: string;
    password?: string;
}

function FormPage() {
    const [formData, setFormData] = useState<FormData>({
        email: '',
        password: ''
    });
    const [errors, setErrors] = useState<FormErrors>({});
    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    // ฟังก์ชัน validate
    const validate = (data: FormData): FormErrors => {
        const newErrors: FormErrors = {};

        // ตรวจสอบ email
        if (!data.email.trim()) {
            newErrors.email = 'กรุณากรอก E-mail';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
            newErrors.email = 'E-mail ไม่ถูกต้อง';
        }

        // ตรวจสอบรหัสผ่าน
        if (!data.password.trim()) {
            newErrors.password = 'กรุณากรอกรหัสผ่าน';
        } else if (data.password.length < 6) {
            newErrors.password = 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร';
        }

        return newErrors;
    };

    // ฟังก์ชัน submit
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSuccessMessage('');
        setErrors({});

        // ตรวจสอบข้อมูล
        const newErrors = validate(formData);
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setLoading(true);
        try {
            // ส่งข้อมูลไปยัง API (ตัวอย่าง)
            const response = await fetch('/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setSuccessMessage('ลงทะเบียนสำเร็จ!');
                setFormData({ email: '', password: '' });
            } else {
                setErrors({ email: 'เข้าสู่ระบบไม่สำเร็จ' });
            }
        } catch (error) {
            setErrors({ email: 'เกิดข้อผิดพลาด กรุณาลองใหม่' });
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    return (
        <div className="h-screen from-blue-50 to-white">
            <div className="mt-10">
                <h1 className="text-center text-4xl font-bold text-gray-800">ลงทะเบียนเข้าสู่ระบบ</h1>
                <p className="text-center text-lg text-gray-600 mt-3">กรุณากรอกข้อมูลของคุณ</p>
            </div>

            <div className="flex justify-center mt-10">
                <form onSubmit={handleSubmit} className="w-full max-w-md bg-white p-8 rounded-lg shadow-lg space-y-6">
                    {/* ข้อมูล Email */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            E-mail
                        </label>
                        <input
                            type="email"
                            name="email"
                            placeholder="กรอก E-mail ของคุณ"
                            value={formData.email}
                            onChange={handleChange}
                            className={`input input-bordered w-full ${errors.email ? 'input-error' : ''}`}
                        />
                        {errors.email && (
                            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                        )}
                    </div>

                    {/* ข้อมูลรหัสผ่าน */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            รหัสผ่าน
                        </label>
                        <div className="flex gap-2">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                placeholder="กรอกรหัสผ่านของคุณ"
                                value={formData.password}
                                onChange={handleChange}
                                className={`input input-bordered w-full ${errors.password ? 'input-error' : ''}`}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="btn btn-outline"
                                title={showPassword ? 'ซ่อนรหัสผ่าน' : 'แสดงรหัสผ่าน'}
                            >
                                {showPassword ? '👁️' : '👁️‍🗨️'}
                            </button>
                        </div>
                        {errors.password && (
                            <p className="text-red-500 text-sm mt-1">{errors.password}</p>
                        )}
                    </div>

                    {/* ข้อความสำเร็จ */}
                    {successMessage && (
                        <div className="alert alert-success">
                            <span>{successMessage}</span>
                        </div>
                    )}

                    {/* ปุ่ม Submit */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="btn btn-primary w-full"
                    >
                        {loading ? 'กำลังประมวลผล...' : 'ลงทะเบียนเข้าสู่ระบบ'}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default FormPage;