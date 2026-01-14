import React from "react";

export interface InputFieldProps {
  icon: string;
  color: string;
  type: string;
  placeholder: string;
  value?: string;
  required?: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const InputField = ({
  icon,
  color,
  type,
  placeholder,
  value,
  required = false,
  onChange,
}: InputFieldProps) => {
  return (
    <div className="relative">
      <i
        className={`fa-solid ${icon} absolute left-4 top-1/2 -translate-y-1/2
                    ${color}`}
      />
      <input
        type={type}
        value={value}
        required={required}
        placeholder={placeholder}
        onChange={onChange}
        className="w-full pl-2 pr-4 py-3
                   bg-white/20 text-white rounded-xl
                   outline-none border border-white/30
                   placeholder-white/60 focus:border-current"
      />
    </div>
  );
};

export default InputField;
