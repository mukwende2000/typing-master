import NavigationLink from "./NavigationLink";
interface Link {
  name: string;
  path: string;
}

const navigationLinks: Link[] = [
  { name: "Course", path: "/" },
  { name: "Review", path: "review" },
  { name: "Typing Test", path: "typing-test" },
  { name: "Games", path: "games" },
  { name: "Statistics", path: "statistics" },
  { name: "Satellite", path: "satellite" },
  { name: "Settings", path: "settings" },
  { name: "Information", path: "information" },
];

function index() {
  return (
    <nav className="basis-[30%]">
      <ul>
        {navigationLinks.map((link) => {
          return <NavigationLink name={link.name} path={link.path} />;
        })}
      </ul>
    </nav>
  );
}

export default index;
