"use client"

import { useState, useEffect } from "react"

interface MaskedNumberInputProps {
  name: string
  placeholder?: string
  className?: string
  required?: boolean
}

export function MaskedNumberInput({ name, placeholder, className = "", required }: MaskedNumberInputProps) {
  const [displayValue, setDisplayValue] = useState("")

  useEffect(() => {
    // no-op: componente client only
  }, [])

  function formatToCurrencyBR(value: string) {
    const digits = value.replace(/\D/g, "")
    if (!digits) return ""
    const number = Number(digits) / 100
    return number.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = e.target.value
    const digits = raw.replace(/\D/g, "")
    const formatted = formatToCurrencyBR(digits)
    setDisplayValue(formatted)
  }

  function getNumericValue(): string {
    // Converte "1.234,56" -> "1234.56"
    if (!displayValue) return ""
    const normalized = displayValue.replace(/\./g, "").replace(",", ".")
    return normalized
  }

  return (
    <>
      <input
        type="text"
        inputMode="numeric"
        placeholder={placeholder}
        className={className}
        value={displayValue}
        onChange={handleChange}
        required={required}
      />
      <input type="hidden" name={name} value={getNumericValue()} />
    </>
  )
}
