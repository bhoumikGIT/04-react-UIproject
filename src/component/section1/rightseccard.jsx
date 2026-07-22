import { RightCContent } from "./rightcardcontent";

export const RightCard = (props) => {
  return (
    <>
      <div className=" h-full w-1/3 shrink-0 relative rounded-4xl overflow-hidden">
        <img
          className="h-full w-full object-cover brightness-75"
          src={props.img}
          alt="img"/>

          <RightCContent
           id={props.id}
           intro={props.intro}
           color={props.color}
           button={props.button} 
          />

      </div>
    </>
  );
};
