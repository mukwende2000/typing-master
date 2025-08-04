import { NavLink } from "react-router-dom";
import { FaCaretLeft } from "react-icons/fa";

type Props = { name: string; path: string };

function NavigationLink({ name, path }: Props) {
  return (
    <li className="mb-3 last:mb-0">
      <NavLink to={path}>
        <FaCaretLeft className="inline" /> {name}
      </NavLink>
    </li>
  );
}

export default NavigationLink;
