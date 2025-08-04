import { FaCaretRight } from "react-icons/fa";

type Props = {
  link: string;
  title: string;
};

function MoreInfoListItem({ link, title }: Props) {
  return (
    <li>
      <FaCaretRight className="inline text-blue-800" />
      <a
        href={link}
        className="text-blue-900 underline text-sm my-1 inline-block hover:font-bold"
      >
        {title}
      </a>
    </li>
  );
}

export default MoreInfoListItem;
