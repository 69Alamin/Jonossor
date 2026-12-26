import { useState } from "react";
import { useT } from "../../hooks/useTranslation";
import { EyeOff, Eye } from "lucide-react";

export function PasswordField({ name, required = true, minLength = 8 }) {
  const [show, setShow] = useState(false),
    { t } = useT();
  return (
    <div className="password-wrap">
      <input
        name={name}
        className="form-control"
        type={show ? "text" : "password"}
        required={required}
        minLength={minLength}
        maxLength={100}
        autoComplete={name === "password" ? "current-password" : "new-password"}
      />
      <button
        type="button"
        className="icon-btn"
        aria-label={t(show ? "ui.hidePassword" : "ui.showPassword")}
        onClick={() => setShow(!show)}
      >
        {show ? <EyeOff size={19} /> : <Eye size={19} />}
      </button>
    </div>
  );
}
