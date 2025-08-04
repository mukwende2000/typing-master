type Option = {
  value: string;
  text: string;
};

type Props = {
  id: string;
  label: string;
  options: Option[];
};

function Select({ id, label, options }: Props) {
  return (
    <div>
      <label className="block" htmlFor={id}>
        {label}
      </label>
      <select name={id} id={id}>
        {options.map((option) => {
          return <option value={option.value}>{option.text}</option>;
        })}
        {/* <option value="on">Sounds on</option> */}
        {/* <option value="off">Sounds off</option> */}
      </select>
    </div>
  );
}

export default Select;
