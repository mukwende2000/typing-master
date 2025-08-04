type Props = {
  property: string;
  value: string;
};
function MainInfoListItem({ property, value }: Props) {
  return (
    <li className="text-sm w-3/5 grid grid-cols-2">
      <span className="font-bold">{property}</span>{" "}
      <span className="-ml-20">{value}</span>
    </li>
  );
}

export default MainInfoListItem;
