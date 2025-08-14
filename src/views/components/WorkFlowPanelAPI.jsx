
import React, { useState } from "react";

const WorkFlowPanelAPI = () => {
    const [formData, setFormData] = useState({
        type: "",
        conn_id: "",
        url: "",
        method: "",
    });

    const [errors, setErrors] = useState({
        type: "",
        conn_id: "",
        url: "",
        method: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });

        // hide error for this field
        setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        let newErrors = {};
        Object.keys(formData).forEach((key) => {
            if (!formData[key]) {
                newErrors[key] = `${key} is required`;
            }
        });

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        try {
            let payload = {
                type: "mysql",
                host: "adra-centralized-db.c9u02kwm21of.ap-south-1.rds.amazonaws.com",
                port: 3306,
                username: "airflow",
                password: "Adra@123",
                database: "airflow_test",
                ingestion_type: "jdbc",

            }
        } catch (error) {
            console.log(error)
        }

        console.log("Form submitted:", formData);
    };

    return (
        <>
            <h3 className="mb-4 text-dark-1">API Form</h3>

            <form onSubmit={handleSubmit} className="w-50">
                {/* Type */}
                <div className="mb-3">
                    <label htmlFor="type" className="form-label">Type</label>
                    <select
                        className="form-select"
                        id="type"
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
                    {errors.type && <div className="text-danger">{errors.type}</div>}
                </div>

                {/* Conn ID */}
                <div className="mb-3">
                    <label htmlFor="conn_id" className="form-label">Connection ID</label>
                    <input
                        type="text"
                        className="form-control"
                        id="conn_id"
                        name="conn_id"
                        value={formData.conn_id}
                        onChange={handleChange}
                    />
                    {errors.conn_id && <div className="text-danger">{errors.conn_id}</div>}
                </div>

                {/* URL */}
                <div className="mb-3">
                    <label htmlFor="url" className="form-label">URL</label>
                    <input
                        type="text"
                        className="form-control"
                        id="url"
                        name="url"
                        value={formData.url}
                        onChange={handleChange}
                    />
                    {errors.url && <div className="text-danger">{errors.url}</div>}
                </div>

                {/* Method */}
                <div className="mb-3">
                    <label htmlFor="method" className="form-label">Method</label>
                    <select
                        className="form-select"
                        id="method"
                        name="method"
                        value={formData.method}
                        onChange={handleChange}
                    >
                        <option value="">Select method</option>
                        <option value="GET">GET</option>
                        <option value="POST">POST</option>
                        <option value="PUT">PUT</option>
                    </select>
                    {errors.method && <div className="text-danger">{errors.method}</div>}
                </div>

                <button type="submit" className="btn btn-primary mt-4">Submit</button>
            </form>
        </>
    );
}

export default WorkFlowPanelAPI