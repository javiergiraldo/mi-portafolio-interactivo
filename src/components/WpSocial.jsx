import React from 'react';

const WpSocial = () => {
  const whatsappNumber = '+573016323855'; 
  const whatsappMessage = encodeURIComponent('¡Hola! Estoy interesado en tus servicios.');
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-500 hover:bg-green-600 text-white shadow-lg rounded-full w-14 h-14 flex items-center justify-center transition-all duration-300 ease-in-out"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-8 h-8"
        >
          <path
            fillRule="evenodd"
            d="M12.315 2.07a.75.75 0 00-.63 1.242l1.493 4.87a.75.75 0 001.11-.485l1.633-1.633a.75.75 0 00-1.06-1.06l-1.633 1.633a.75.75 0 00-.485 1.11l4.87 1.493a.75.75 0 001.242-.63l-4.43-4.429a.75.75 0 00-.63-.631zM6.5 10.5a.75.75 0 01.75-.75h1.75a.75.75 0 01.75.75v1.75a.75.75 0 01-.75.75H7.25a.75.75 0 01-.75-.75V10.5zM10.5 6.5a.75.75 0 01.75-.75h1.75a.75.75 0 01.75.75v1.75a.75.75 0 01-.75.75h-1.75a.75.75 0 01-.75-.75V6.5zM14.5 10.5a.75.75 0 01.75-.75h1.75a.75.75 0 01.75.75v1.75a.75.75 0 01-.75.75h-1.75a.75.75 0 01-.75-.75V10.5zM10.5 14.5a.75.75 0 01.75-.75h1.75a.75.75 0 01.75.75v1.75a.75.75 0 01-.75.75h-1.75a.75.75 0 01-.75-.75V14.5zM14.5 14.5a.75.75 0 01.75-.75h1.75a.75.75 0 01.75.75v1.75a.75.75 0 01-.75.75h-1.75a.75.75 0 01-.75-.75V14.5zM6.5 14.5a.75.75 0 01.75-.75h1.75a.75.75 0 01.75.75v1.75a.75.75 0 01-.75.75H7.25a.75.75 0 01-.75-.75V14.5zM6.5 18.5a.75.75 0 01.75-.75h5.75a.75.75 0 01.75.75v1.75a.75.75 0 01-.75.75H7.25a.75.75 0 01-.75-.75V18.5zM14.5 18.5a.75.75 0 01.75-.75h3.75a.75.75 0 01.75.75v1.75a.75.75 0 01-.75.75h-3.75a.75.75 0 01-.75-.75V18.5z"
            clipRule="evenodd"
          />
        </svg>
      </a>
    </div>
  );
};

export default WpSocial;