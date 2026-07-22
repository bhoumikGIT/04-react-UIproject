import { LeftContent } from "./leftcontent";
import { RightContent } from "./rightcontent";

export const Section1content = (props) => {
  return (
    <>
      <div className="flex gap-10 items-center p-10 h-[90vh]">
        <LeftContent />
        <RightContent users={props.users} />
      </div>
    </>
  );
};
