import MainInfoListItem from "./Components/MainInfoListItem";
import MoreInfoListItem from "./Components/MoreInfoListItem";
import Button from "../../shared/Button";

function index() {
  return (
    <div>
      <h1 className="text-3xl text-green-100 mb-2">Information</h1>
      <h2 className="text-2xl mb-2">TypingMaster Pro Typing Tutor</h2>
      <div className="border-b border-t py-2">
        <ul>
          <MainInfoListItem property="Version" value="7.10[2011]" />
          <MainInfoListItem property="Build" value="808RP; 2011-05-02" />
          <MainInfoListItem property="User" value="Mukwende" />
          <MainInfoListItem
            property="License"
            value="Xamtra (256 concurrent lic)"
          />
        </ul>
        <Button>Enter License</Button>
      </div>
      <section className="my-2">
        <h3 className="text-sm font-bold">More Information</h3>
        <ul>
          <MoreInfoListItem title="Introduction to TypingMaster" link="" />
          <MoreInfoListItem title="User Manuel" link="" />
          <MoreInfoListItem
            title="Educational and business customers"
            link=""
          />
        </ul>
      </section>
      <section>
        <h3 className="text-sm font-bold">Internet Links</h3>
        <ul>
          <MoreInfoListItem title="www.TypingMaster.com" link="" />
          <MoreInfoListItem title="Technical Support" link="" />
          <MoreInfoListItem title="Check for updates" link="" />
        </ul>
      </section>
      <footer className="border-t mt-3 py-2">
        <p className="text-xs">
          Copyright 1992-2011 TypingMaster, Inc. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default index;
