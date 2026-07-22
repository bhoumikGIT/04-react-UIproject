import { Arrow } from "./arrow";
import { Text } from "./herotext";

export const LeftContent = () => {
  return (
    <>
      <div className="h-full w-1/3 flex justify-between flex-col">
        <Text />
        <Arrow />
      </div>
    </>
  );
};
