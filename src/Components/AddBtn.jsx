import React from "react";
import { FiPlus } from "react-icons/fi";

const AddBtn = ({ onClick }) => {
    return (
        <button
            onClick={onClick}
            className="fixed bottom-10 right-10 w-16 h-16 flex items-center justify-center bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 active:scale-95 transition-all duration-200"
            aria-label="Add"
        >
            <FiPlus size={48} />
        </button>
    );
};

export default AddBtn;
