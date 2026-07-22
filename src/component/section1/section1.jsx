import { Navbar } from "./navbar";
import { Section1content } from "./sect1content";

export const Section1 = (props) => {
  return (
    <>
      <Navbar />
      <Section1content users={props.users} />
    </>
  );
};
