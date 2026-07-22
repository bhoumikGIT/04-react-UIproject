import { RightCard } from "./rightseccard";

export const RightContent = (props) => {

  

  return (
    <>
      <div id="right" className="h-full flex flex-nowrap gap-10 overflow-x-auto rounded-4xl w-full p-6">
      {
      props.users.map((e, id) => (
        <RightCard
          key={id}
          id={id}
          img={e.img}
          intro={e.intro}
          color={e.color}
          button={e.button}
         />
      ))
      }
      </div>
    </>
  );
};
