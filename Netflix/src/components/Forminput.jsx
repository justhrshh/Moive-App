import React from 'react'

const FormInput = ({
  type,
  placeholder,
  name,
  value,
  onChange
}) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      name={name}
      value={value}
      onChange={onChange}
      className="form-input"
    />
  )
}

export default FormInput