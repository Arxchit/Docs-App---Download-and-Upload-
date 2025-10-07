import React from "react";
import { FaRegFileAlt } from "react-icons/fa";
import { LuDownload } from "react-icons/lu";
import { IoClose } from "react-icons/io5";
import { motion, useMotionValue, useAnimation } from "framer-motion";

const Card = ({ data, reference }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const controls = useAnimation();

  const handleDragEnd = () => {
    setTimeout(() => {
      controls.start({ x: 0, y: 0 });
    }, 2000);
  };

  return (
    <motion.div
      drag
      dragConstraints={reference}
      whileDrag={{ scale: 1.1 }}
      style={{ x, y }}
      animate={controls}
      onDragEnd={handleDragEnd}
      className="card flex-shrink-0 relative w-60 h-72 rounded-[40px] bg-zinc-900/90 text-white px-8 py-10 overflow-hidden"
    >
      <FaRegFileAlt />
      <p className="text-sm leading-tight mt-5 font-semibold truncate">
        {data.desc}
      </p>

      <div className="footer absolute bottom-0 w-full left-0">
        <div className="flex items-center justify-between px-8 py-3 mb-3">
          <h5>{data.filesize}</h5>
          <span className="w-7 h-7 bg-zinc-600 rounded-full flex items-center justify-center">
            {data.close ? <IoClose /> : <LuDownload size=".8em" color="#fff" />}
          </span>
        </div>

        {data.tag.isOpen && (
          <div
            className={`tag w-full py-5 ${
              data.tag.tagColor === "blue" ? "bg-blue-600" : "bg-green-600"
            } flex items-center justify-center`}
          >
            {data.tag.tagTitle === "Download now" ? (
              <a
                href={data.fileURL}
                download={data.desc}
                className="text-sm font-semibold"
              >
                {data.tag.tagTitle}
              </a>
            ) : (
              <h3 className="text-sm font-semibold">{data.tag.tagTitle}</h3>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Card;
