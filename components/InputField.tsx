interface Props {
  title: string;
  value: string | number;
  htmlFor: string;
  type: string;
  onChange: (value: any) => void;
}

export default ({ title, value, htmlFor, type, onChange }: Props) => {
  return type !== "number" ? (
    <>
      <label htmlFor={htmlFor}>{title}</label>
      <br />
      <input
        className="w-full p-2 rounded-xl"
        type={type}
        id={htmlFor}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required
      />
      <br />
    </>
  ) : (
    <>
      <label htmlFor={htmlFor}>{title}</label>
      <br />
      <input
        className="w-full p-2 rounded-xl"
        type={type}
        id={htmlFor}
        value={value}
        step={0.01}
        min={0}
        onChange={(e) => onChange(Number(e.target.value))}
        required
      />
      <br />
    </>
  );
};
