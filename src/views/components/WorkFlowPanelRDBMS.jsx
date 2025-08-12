import React, { useState } from 'react';
import { FaEye, FaEyeSlash } from "react-icons/fa";
import CustomInput from '../../reusableComponents/CustomInput';
import { UI_InputFields } from '../utils/data';
import { InputFunction } from '../../reusableFunctions/InputFunction';

const WorkFlowPanelRDBMS = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        type: "",
        host: "",
        port: "",
        database: "",
        username: "",
        password: "",
    });
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });

        // Remove error for that specific field if user changes it
        if (submitted) {
            setErrors((prev) => ({ ...prev, [name]: "" }));
        }
    };

    const validate = () => {
        let tempErrors = {};
        if (!formData.type) tempErrors.type = "Type is required";
        if (!formData.host) tempErrors.host = "Host is required";
        if (!formData.port) tempErrors.port = "Port is required";
        else if (isNaN(formData.port)) tempErrors.port = "Port must be a number";
        if (!formData.database) tempErrors.database = "Database name is required";
        if (!formData.username) tempErrors.username = "Username is required";
        if (!formData.password) tempErrors.password = "Password is required";

        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        if (validate()) {
            console.log("Form Data:", formData);
        }
    };

    return (
        <>
            <h3 className="mb-4 text-dark-1">RDBMS Form</h3>
            <form className="w-50" onSubmit={handleSubmit}>
                {/* TYPE */}
                <div className="mb-3">
                    <label htmlFor="type" className="form-label">Type</label>
                    <select
                        className="form-select"
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                    >
                        <option value="">Select type</option>
                        <option value="postgres">Postgres</option>
                        <option value="mysql">MySQL</option>
                        <option value="mssql">MSSQL</option>
                        <option value="oracle">Oracle</option>
                    </select>
                    {submitted && errors.type && <div className="text-danger mt-2">{errors.type}</div>}
                </div>

                {/* HOST */}
                <div className="mb-3">
                    <label htmlFor="host" className="form-label">Host</label>
                    <input
                        type="text"
                        className="form-control"
                        name="host"
                        value={formData.host}
                        onChange={handleChange}
                    />
                    {submitted && errors.host && <div className="text-danger mt-2">{errors.host}</div>}
                </div>

                {/* PORT */}
                <div className="mb-3">
                    <label htmlFor="port" className="form-label">Port</label>
                    <input
                        type="text"
                        className="form-control"
                        name="port"
                        value={formData.port}
                        onChange={handleChange}
                    />
                    {submitted && errors.port && <div className="text-danger mt-2">{errors.port}</div>}
                </div>

                {/* DATABASE */}
                <div className="mb-3">
                    <label htmlFor="database" className="form-label">Database</label>
                    <input
                        type="text"
                        className="form-control"
                        name="database"
                        value={formData.database}
                        onChange={handleChange}
                    />
                    {submitted && errors.database && <div className="text-danger mt-2">{errors.database}</div>}
                </div>

                {/* USERNAME */}
                <div className="mb-3">
                    <label htmlFor="username" className="form-label">Username</label>
                    <input
                        type="text"
                        className="form-control"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                    />
                    {submitted && errors.username && <div className="text-danger mt-2">{errors.username}</div>}
                </div>

                {/* PASSWORD */}
                <div className="mb-3">
                    <label htmlFor="password" className="form-label">Password</label>
                    <div style={{ position: "relative" }}>
                        <input
                            type={showPassword ? "text" : "password"}
                            className="form-control"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            style={{ paddingRight: "40px" }}
                        />
                        <span
                            onClick={() => setShowPassword(!showPassword)}
                            style={{
                                position: "absolute",
                                right: "10px",
                                top: "50%",
                                transform: "translateY(-50%)",
                                cursor: "pointer",
                                zIndex: 2,
                            }}
                        >
                            {showPassword ? <FaEyeSlash /> : <FaEye />}
                        </span>
                    </div>
                    {submitted && errors.password && <div className="text-danger mt-2">{errors.password}</div>}
                </div>

                {/* {
                    InputFunction(UI_InputFields.workpanelData)
                } */}

                {/* SUBMIT */}
                <button type="submit" className="btn btn-primary">Submit</button>
            </form>
        </>
    );
};

export default WorkFlowPanelRDBMS;
