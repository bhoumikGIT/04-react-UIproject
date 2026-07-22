import { Section1 } from "./component/section1/section1";
import { Section2 } from "./component/Section2/Section2";
import "remixicon/fonts/remixicon.css";

function App() {

  const users = [
    {
      img : "https://i.pinimg.com/1200x/f7/bf/bd/f7bfbd2790aac0718e9f4ce075f876e7.jpg",
      intro : "",
      color : 'blue',
      button : "Satisfied"
    },
    {
      img : "https://i.pinimg.com/1200x/e7/63/9d/e7639d963144634740f7287bd2d47e67.jpg",
      intro : "",
      color : 'lightseagreen',
      button : "Undersurved"
    },
    {
      img : "https://i.pinimg.com/736x/2c/29/3d/2c293d408990e9b12191def0b9155714.jpg",
      intro : "",
      color : 'orange',
      button : "Underbanked"
    },
    {
      img : "https://i.pinimg.com/736x/1b/e1/cf/1be1cf43cec060ade7df8e23507d7637.jpg",
      intro : "",
      color : 'black',
      button : "Satisfied"
    },
    {
      img : "https://i.pinimg.com/736x/91/85/4e/91854ea7c72ebe01a66075ddfae61d35.jpg",
      intro : "",
      color : 'pink',
      button : "Satisfied"
    }
  ];
  
  return (
    <>
      <Section1 users={users} />
      <Section2 />
    </>
  );
}

export default App;
