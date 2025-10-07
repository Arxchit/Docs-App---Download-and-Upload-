import React, { useRef } from "react";
import Card from "./Card";
import AddBtn from "./AddBtn";


const Foreground = () => {

  const ref = useRef(null)
  const data = [
    {
      desc: "This is the card that does nothing",
      filesize: ".9mb",
      close: false,
      tag: { isOpen: true, tagTitle: "Upload now", tagColor: "blue" },
    },
    {
      desc: "This is the card that does nothing",
      filesize: ".9mb",
      close: true,
      tag: { isOpen: true, tagTitle: "Download now", tagColor: "green" },
    },
    {
      desc: "This is the card that does nothing",
      filesize: ".9mb",
      close: false,
      tag: { isOpen: true, tagTitle: "Upload now", tagColor: "blue" },
    },
  ];

  return (
    <>
      <div ref={ref} className="fixed top-0 p-5 left-0 z-[3] w-full h-full flex gap-10 flex-wrap ">
        {data.map((item, index) => (
          <Card key={index} data={item} reference={ref}/>
        ))}
        <AddBtn/>
      </div>
    </>
  );
};

export default Foreground;
