import React from 'react'

export default function SearchBar({ value, onChange, placeholder }) {
  return (
    <input
      value={value}
      onChange={e=>onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full p-3 border rounded-xl focus:outline-none focus:ring focus:ring-indigo-200"
    />
  )
}
