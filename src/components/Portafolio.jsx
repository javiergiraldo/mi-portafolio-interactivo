import React from "react";
import ServicioCard from "./ServicioCard";
import Header from "./Header"; 
import Footer from "./Footer";
import WpSocial from "./WpSocial";

const Portafolio = () => {
  const servicios = [
    {
      imageUrl: "/src/assets/hooks-react.png",
      title: "Automatización de Cerraduras",
      description: "Soluciones inteligentes de control de acceso mediante tecnología Arduino...",
      link: "#",
    },
    {
      imageUrl: "/src/assets/hooks-react.png",
      title: "Sistema Detca",
      description: "Sistema avanzado de monitoreo ambiental que detecta y analiza contaminantes...",
      link: "#",
    },
    {
      imageUrl: "/src/assets/hooks-react.png",
      title: "Desarrollo de Software",
      description: "Creación de soluciones digitales personalizadas que transforman ideas en aplicaciones funcionales...",
      link: "#",
    },
    {
      imageUrl: "/src/assets/hooks-react.png",
      title: "Seguridad Informática",
      description: "Protección integral para tu infraestructura digital con soluciones personalizadas de ciberseguridad...",
      link: "#",
    },
    {
      imageUrl: "/src/assets/hooks-react.png",
      title: "Asesoría Tecnológica",
      description: "Consultoría especializada para optimizar tus recursos tecnológicos y alinearlos con tus objetivos empresariales...",
      link: "#",
    },
    {
      imageUrl: "/src/assets/hooks-react.png",
      title: "Ensamble de Computadores Personalizados",
      description: "Diseño y construcción de equipos a medida según tus necesidades específicas de rendimiento...",
      link: "#",
    },
    {
      imageUrl: "/src/assets/hooks-react.png",
      title: "Consultoría en Inteligencia Artificial Aplicada",
      description: "Servicios especializados de consultoría e implementación de soluciones de IA para empresas...",
      link: "#",
    },
    {
      imageUrl: "/src/assets/hooks-react.png",
      title: "Desarrollo de Soluciones IoT Empresariales",
      description: "Diseñamos ecosistemas completos de Internet de las Cosas (IoT) que integran hardware y software...",
      link: "#",
    },
    {
      imageUrl: "/src/assets/hooks-react.png",
      title: "Academia de Capacitación Tecnológica",
      description: "Programas de formación especializada en tecnologías emergentes...",
      link: "#",
    },
  ];

  return (
    <>
      <Header />
      <div className="container mx-auto mt-24">
        <h1 className="font-bold primary-font text-4xl text-center text-gray-800 mb-8">
          Portafolio de Proyectos y Servicios
        </h1>
        <p className="text-center font-semibold primary-text text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
          Aquí puedes ver una selección de mis proyectos y servicios más importantes. Si deseas más información, no dudes en contactarme.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-12">
          {servicios.map((servicio, index) => (
            <ServicioCard key={index} {...servicio} />
          ))}
        </div>
      </div>
      <div className="max-h-3">
        <Footer />
        <WpSocial />
      </div>
    </>
  );
};

export default Portafolio;