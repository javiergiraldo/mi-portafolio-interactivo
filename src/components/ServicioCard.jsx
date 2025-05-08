import React from "react";
import { useInteractiveCard } from "../hooks/useInteractiveCard";

const ServicioCard = ({ imageUrl, title, description, link }) => {
  const { handleMouseEnter, handleMouseLeave } = useInteractiveCard();

  return (
    <div
      className="max-w-xs rounded-lg shadow-xl bg-white overflow-hidden transform transition-all duration-300 ease-in-out"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <img
        src={imageUrl}
        alt={title}
        className="w-full h-56 object-cover"
      />
      <div className="p-4">
        <h3 className="text-2xl primary-font font-semibold text-sky-600">{title}</h3>
        <p className="text-gray-600 mt-2">{description}</p>
        <a href={link} className="mt-4 text-blue-500 hover:text-blue-700">
          Más detalles aquí
        </a>
      </div>
    </div>
  );
};

export default ServicioCard;