import React from 'react';
import { Form } from 'react-bootstrap';

const CustomSelect = ({
    labelName,
    name,
    value,
    onChange,
    className,
    options = [],
    required
}) => {
    return (
        <div className="mb-3">
            {labelName && <label className="form-label">{labelName}</label>}
            <Form.Select
                name={name}
                value={value}
                onChange={onChange}
                className={className}
                required={required}
            >
                {options.map((opt, idx) => (
                    <option key={idx} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </Form.Select>
        </div>
    );
};

export default CustomSelect;
