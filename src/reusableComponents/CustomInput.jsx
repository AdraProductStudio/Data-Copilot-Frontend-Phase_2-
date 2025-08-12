import React from 'react'
import { Form } from 'react-bootstrap'

const CustomInput = ({
    labelName ,
    className,
    name,
    value,
    onChange,
    type,
    category,
    placeholder,
    required
}) => {
    return (
        <>
            <Form.Label>{labelName}</Form.Label>
            <Form.Control
                required={required}
                className={className}
                name={name}
                value={value}
                onChange={onChange}
                type={type}
                category={category}
                placeholder={placeholder}
            />
        </>
    )
}

export default CustomInput
