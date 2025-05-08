import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-200 py-8 mt-12">
      <div className="container mx-auto text-center text-gray-600">
        <p className="mb-2">
          © {new Date().getFullYear()} Mi Portafolio. Todos los derechos reservados.
        </p>
        <p className="text-sm">
          kappak-dev 2025.
        </p>
      </div>
    </footer>
  );
};

export default Footer;