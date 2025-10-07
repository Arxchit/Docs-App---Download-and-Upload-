import React, { useRef, useState } from "react";
import Card from "./Card";
import AddBtn from "./AddBtn";

const Foreground = () => {
  const ref = useRef(null);
  const fileInputRef = useRef(null);
  const [data, setData] = useState([]);

  // open hidden file input
  const handleAddClick = () => {
    fileInputRef.current.click();
  };

  // when file selected
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const newCard = {
      desc: file.name,
      filesize: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
      close: false,
      tag: { isOpen: true, tagTitle: "Download now", tagColor: "green" },
      fileURL: URL.createObjectURL(file),
    };

    setData((prev) => [...prev, newCard]);
  };

  return (
    <>
      <div
        ref={ref}
        className="fixed top-0 p-5 left-0 z-[3] w-full h-full flex gap-10 flex-wrap"
      >
        {data.map((item, index) => (
          <Card key={index} data={item} reference={ref} />
        ))}
        <AddBtn onClick={handleAddClick} />
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileUpload}
          style={{ display: "none" }}
        />
      </div>
    </>
  );
};

export default Foreground;
