import Dropdown from "./Dropdown";

export default function CommitteeRoleItem({
  role = {},
  icon = null,
  value = "",
  onChange = () => {},
}) {
  const {
    label = "",
    locked = false,
    options = [],
    required = false,
  } = role;

  const displayValue = value || options[0] || "";

  const Label = (
    <span className="flex items-center gap-1">
      {label}
      {required && <span className="text-red-500">*</span>}
    </span>
  );

  // 🔒 role ถูก lock → แสดง input disabled
  if (locked) {
    return (
      <div>
        <label className="flex items-center gap-2 mb-1 text-sm font-medium text-gray-700">
          {icon}
          {Label}
        </label>

        <input
          type="text"
          className="
            w-full p-2.5 rounded-lg border
            bg-gray-100 text-gray-700 text-sm
          "
          value={displayValue}
          disabled
          readOnly
        />
      </div>
    );
  }

  // 🔓 role ปกติ → ใช้ Dropdown
  return (
    <Dropdown
      icon={icon}
      label={Label}
      value={value}
      onChange={onChange}
      options={options}
    />
  );
}
