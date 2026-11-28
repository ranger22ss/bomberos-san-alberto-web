import React, { useState, useEffect, useRef } from "react";
import dianaImage from '../assets/diana.webp';
import giscelaImage from '../assets/giscela.webp';
import './Nosotros.css'; // Asegúrate de que esta ruta sea correcta

// Importa tus imágenes aquí
import maritzaImage from '../assets/barrionuevo.webp';
import joseImage from '../assets/barrionuevo2.webp';
import mauricioImage from '../assets/monroy2.webp';
import angelImage from '../assets/fuentes.webp';
import nathaliaImage from '../assets/monroy3.webp';
import javierImage from '../assets/monroy.webp';
import ChanagaImage from '../assets/chanaga.webp';
import martinezImage from '../assets/martinez.webp';
import SierraImage from '../assets/sierra.webp';
import VeraImage from '../assets/vera.webp';
import MoralesImage from '../assets/morales.webp';
import GermanImage from '../assets/german.webp';
import JorgeImage from '../assets/jorge.webp';


const equipoCategorizado = {
    "Comandancia": [
        {
            "nombre": "Maritza Barrionuevo Quiñonez",
            "cargo": "Comandante",
            "foto": maritzaImage,
            "biografia": "Líder con más de una década de experiencia, impulsora del crecimiento técnico y humano de la institución desde 2023, ha logrado importantes alianzas estratégicas para el fortalecimiento del cuerpo, destacándose por su visión estratégica y capacidad de gestión.",
            "rangoIcono": "🎖️"
        },
        {
            "nombre": "Ángel Miguel Fuentes Barajas",
            "cargo": "Subcomandante",
            "foto": angelImage,
            "biografia": "Fundador y pilar fundamental del cuerpo de bomberos, con una dedicación inquebrantable desde 2009. Teniente del cuerpo de bomberos. Posee formación, experiencia y liderazgo institucional. Participa activamente en operaciones y procesos administrativos estratégicos.",
            "rangoIcono": "⭐"
        }
    ],
    "Personal administrativo": [
        {
            "nombre": "Javier Monroy Jaimes",
            "cargo": "Administrativo",
            "foto": javierImage,
            "biografia": "El más experimentado del grupo en conducción de vehículos de emergencia. Actualmente lidera el equipo de conductores, asegurando que cada movilización sea oportuna y segura.",
            "rangoIcono": "🧑‍🚒"
        },
        {
            "nombre": "Javier Mauricio Monroy Barrionuevo",
            "cargo": "Administrativo",
            "foto": mauricioImage,
            "biografia": "Apoya tanto en la línea operativa como en la gestión interna del cuerpo. Con amplia experiencia y sentido estratégico, es enlace clave entre lo administrativo y lo operativo. Siempre dispuesto, resolutivo y con una visión clara de crecimiento institucional.",
            "rangoIcono": "✍️"
        },
        {
            "nombre": "Giscela Fernanda Becerra Torrado",
            "cargo": "Auxiliar administrativa",
            "foto": giscelaImage,
            "biografia": "Apoya la organización documental y el desarrollo de las actividades administrativas de la institución. Su función comprende el registro y la actualización de información, el seguimiento de trámites y el apoyo a la atención de solicitudes. Con una gestión ordenada y coordinada con el equipo administrativo, contribuye a que los procesos internos acompañen de manera oportuna el servicio bomberil.",
            "rangoIcono": null
        }
    ],
    "Equipo profesional": [
        {
            "nombre": "Diana Martínez",
            "cargo": "Fiscal",
            "foto": dianaImage,
            "biografia": "Ejerce la fiscalización de la gestión institucional, con atención al manejo de los recursos y al cumplimiento de las disposiciones internas. Su labor se orienta a revisar los soportes de la gestión, advertir novedades y promover prácticas transparentes y responsables. Desde este cargo contribuye al cuidado del patrimonio y a la confianza en el trabajo del Cuerpo de Bomberos.",
            "rangoIcono": "✍️"
        },
        {
            "nombre": "Jorge Núñez",
            "cargo": "Jurídico",
            "foto": JorgeImage,
            "biografia": "Encargado de brindar soporte legal al cuerpo de bomberos. Garantiza que cada acción institucional esté dentro del marco normativo vigente. Su orientación jurídica fortalece la transparencia, el cumplimiento y la toma de decisiones responsables.",
            "rangoIcono": "✍️"
        },
        {
            "nombre": "Germán Gonzales",
            "cargo": "Psicólogo",
            "foto": GermanImage,
            "biografia": "Brinda apoyo emocional y psicosocial al personal operativo y administrativo. Su trabajo fortalece la salud mental, la convivencia y la preparación emocional ante situaciones de alto estrés, propias del servicio bomberil.",
            "rangoIcono": "✍️"
        },
        {
            "nombre": "Jesús Manuel Cabrera Santos",
            "cargo": "Profesional de Seguridad y Salud en el Trabajo (SST)",
            "foto": null,
            "biografia": "Responsable de implementar y mantener las condiciones seguras en las actividades operativas y administrativas. Su labor garantiza que cada miembro del cuerpo trabaje bajo estándares que protejan su integridad física y mental.",
            "rangoIcono": "✍️"
        }
    ],
    "Personal operativo": [
        {
            "nombre": "Mayerly Sierra",
            "cargo": "Bombera Operativa",
            "foto": SierraImage,
            "biografia": "Incorporación reciente al cuerpo. Actualmente en proceso de capacitación y fortalecimiento de habilidades operativas. Con disposición y compromiso con la labor bomberil.",
            "rangoIcono": "👩‍🚒"
        },
        {
            "nombre": "José Barrionuevo",
            "cargo": "Bombero Operativo",
            "foto": joseImage,
            "biografia": "Miembro comprometido, con alto sentido del deber y respeto por la jerarquía. Su actitud colaborativa lo convierte en un apoyo constante durante las intervenciones.",
            "rangoIcono": "👩‍🚒"
        },
        {
            "nombre": "Maribel Chanaga",
            "cargo": "Cabo",
            "foto": ChanagaImage,
            "biografia": "Especialista en incendios forestales y atención prehospitalaria (APH). Como cabo, combina conocimiento técnico y liderazgo operativo. Referente dentro del equipo.",
            "rangoIcono": "👩‍🚒"
        },
        {
            "nombre": "Erika Martínez",
            "cargo": "Cabo",
            "foto": martinezImage,
            "biografia": "Capacitada en control de incendios forestales y APH. Su profesionalismo, experiencia y temple en emergencias la convierten en una figura clave del cuerpo operativo.",
            "rangoIcono": "👩‍🚒"
        },
        {
            "nombre": "Cristian Navas",
            "cargo": "Bombero Operativo",
            "foto": null,
            "biografia": "Bombero capacitado y conductor habilitado para manejar máquina extintora. Cuenta con sólida experiencia en emergencias, destacándose por su responsabilidad y precisión al momento de conducir bajo presión.",
            "rangoIcono": "🧑‍🚒"
        },
        {
            "nombre": "Sebastián Morales",
            "cargo": "Cabo",
            "foto": MoralesImage,
            "biografia": "Cabo activo con experiencia en manejo de máquina extintora. Se destaca por su liderazgo en emergencias y por su compromiso con la formación y disciplina del equipo.",
            "rangoIcono": "🧑‍🚒"
        },
        {
            "nombre": "Nathalia Monroy",
            "cargo": "Bombera Operativa",
            "foto": nathaliaImage,
            "biografia": "Encargada de la estrategia de comunicación institucional. Asegura que la comunidad esté informada con transparencia, veracidad y responsabilidad sobre las acciones del cuerpo de bomberos.",
            "rangoIcono": "✍️"
        },
        {
            "nombre": "Shayra Vera",
            "cargo": "Bombera Operativa",
            "foto": VeraImage,
            "biografia": "Miembro activo del equipo. Participa con disposición en las actividades operativas y está en constante proceso de formación.",
            "rangoIcono": "👩‍🚒"
        },
        {
            "nombre": "Erick Santiago Riaño León",
            "cargo": "Conductor",
            "foto": null,
            "rangoIcono": null,
            "biografia": "Se incorpora al personal operativo como conductor. Su función es apoyar la movilización del personal y de los recursos de la estación, siguiendo las indicaciones del mando y priorizando la seguridad durante los desplazamientos. Participa en el alistamiento básico del vehículo y en el reporte de novedades, como parte de la preparación necesaria para responder a las emergencias."
        },
        {
            "nombre": "Jaime Andrés Almeyda Delgado",
            "cargo": "Conductor",
            "foto": null,
            "rangoIcono": null,
            "biografia": "Integra el equipo operativo en el área de conducción. Su labor se orienta al traslado seguro del personal y de los equipos, al cuidado de los vehículos asignados y a la coordinación con los responsables del servicio. El seguimiento de las revisiones básicas y la comunicación oportuna de novedades forman parte de su aporte a la disponibilidad de los recursos de la estación."
        },
        {
            "nombre": "Diego Fernando Leal Hernández",
            "cargo": "Conductor",
            "foto": null,
            "rangoIcono": null,
            "biografia": "Se vincula al personal operativo como conductor, con funciones de apoyo a los desplazamientos y a la movilización de recursos durante los servicios institucionales. Participa en la preparación del vehículo, la revisión básica antes de salir y el reporte de las condiciones encontradas. Su trabajo debe mantenerse coordinado con el mando, con atención al cuidado del equipo y a la seguridad de las personas."
        },
        {
            "nombre": "Faider Stiven Barrera",
            "cargo": "Aspirante",
            "foto": null,
            "rangoIcono": null,
            "biografia": "Inicia su proceso de formación y adaptación a la vida institucional como aspirante. Su participación se desarrolla en las actividades autorizadas y bajo la orientación del personal responsable, de acuerdo con su etapa de aprendizaje. Este proceso busca fortalecer la disciplina, el trabajo en equipo, la prevención y el compromiso con la comunidad, antes de asumir funciones que requieran preparación y autorización específicas."
        }
    ]
};


const avatarMiembro = (nombre) => {
    const iniciales = nombre.trim().split(/\s+/).slice(0, 2).map((parte) => parte[0]).join('').toUpperCase();
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160"><rect width="160" height="160" rx="80" fill="#0b2743"/><text x="80" y="85" text-anchor="middle" dominant-baseline="middle" fill="white" font-family="Arial,sans-serif" font-size="48">' + iniciales + '</text></svg>'
    );
};

export default function Nosotros() {
    const [expandedSections, setExpandedSections] = useState({
        historia: true,
        misionVisionObjetivos: false,
        vehiculos: false,
        himno: false,
        talentoHumano: false,
    });

    const toggleSection = (sectionName) => {
        setExpandedSections(prevState => ({
            ...prevState,
            [sectionName]: !prevState[sectionName]
        }));
    };

    const [selectedMember, setSelectedMember] = useState(null);
    const talentoBottomRef = useRef(null);
    const talentoGridRef = useRef(null);

    useEffect(() => {
        if (selectedMember) {
            document.body.classList.add('no-scroll');
        } else {
            document.body.classList.remove('no-scroll');
        }
        return () => {
            document.body.classList.remove('no-scroll');
        };
    }, [selectedMember]);

    const openModal = (member) => {
        setSelectedMember(member);
    };

    const closeModal = () => {
        setSelectedMember(null);
    };

    const scrollToFullTeam = () => {
        if (talentoBottomRef.current) {
            talentoBottomRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
        }
        if (talentoGridRef.current) {
            talentoGridRef.current.classList.add('talento-highlight');
            setTimeout(() => {
                talentoGridRef.current?.classList.remove('talento-highlight');
            }, 1600);
        }
    };

    return (
        // NUEVO CONTENEDOR PRINCIPAL PARA AISLAR EL LAYOUT DE ESTA PÁGINA
        <div className="nosotros-page-wrapper">
            <div className="nosotros-main-container">
                {/* Sección Hero */}
                <header className="nosotros-hero-section">
                    <h1 className="nosotros-h1">Nosotros</h1>
                    <p className="nosotros-hero-subtitle">
                        Conoce la historia, la misión y al valioso equipo humano que día a día protege a San Alberto.
                    </p>
                </header>

                {/* Contenedor principal para las secciones del acordeón */}
                <div className="accordion-sections-wrapper">

                    {/* Sección: Nuestra Historia */}
                    <div className="accordion-item">
                        <button
                            className={`accordion-header ${expandedSections.historia ? 'active' : ''}`}
                            onClick={() => toggleSection('historia')}
                        >
                            Nuestra Historia
                            <i className={`fas fa-chevron-down ${expandedSections.historia ? 'rotate' : ''}`}></i>
                        </button>
                        <div className={`accordion-content ${expandedSections.historia ? 'expanded' : ''}`}>
                            <p className="nosotros-historia-paragraph">
                                El Cuerpo de Bomberos Voluntarios de San Alberto, Cesar, fue fundado oficialmente el 14 de abril de 2009...
                            </p>
                            {/* ... el resto de los párrafos de la historia ... */}
                             <p className="nosotros-historia-paragraph">
                                El Cuerpo de Bomberos Voluntarios de San Alberto, Cesar, fue fundado oficialmente el 14 de abril de 2009, en respuesta a la urgente necesidad de atención de emergencias en el municipio. Esta valiosa iniciativa fue liderada por el entonces alcalde Rubiel Pérez Estupiñán, quien no solo impulsó la creación del cuerpo bomberil, sino que también estableció la sobretasa bomberil, garantizando una fuente de financiación esencial para su sostenimiento. Junto a él, el fundador Ángel Miguel Fuentes Barajas, actual teniente, asumió el reto de conformar esta importante institución.
                            </p>
                            <p className="nosotros-historia-paragraph">
                                En sus primeros años, los recursos fueron muy limitados. El primer vehículo operativo fue una motocicleta propiedad del comandante Ángel Fuentes, utilizada para transportar extintores y atender emergencias básicas, reflejando el compromiso y sacrificio de sus miembros fundadores.
                            </p>
                            <p className="nosotros-historia-paragraph">
                                En septiembre de 2014, gracias a la gestión de la exalcaldesa Nury Estella Cataño Cardona, se adquirió el terreno donde se construiría la sede institucional, concretándose la entrega en 2016 y brindando una base sólida para el crecimiento del cuerpo de bomberos.
                            </p>
                            <p className="nosotros-historia-paragraph">
                                A partir de entonces, la institución se fortaleció considerablemente. Bajo la administración del alcalde Pedro Rafael Guevara Chogo, se hicieron entregas significativas de recursos estratégicos: en 2017 un vehículo de intervención rápida, en 2019 dos camionetas para logística, y en 2020 un carro tanque de 5.000 litros para atención de incendios estructurales y forestales.
                            </p>
                            <p className="nosotros-historia-paragraph">
                                En 2021, se recibió una máquina extintora, fruto de una gestión iniciada en 2016 por el coordinador departamental Jorge Zuleta y la entonces subcomandante Maritza Barrionuevo Quiñonez, con respaldo del Ministerio del Interior, la Dirección Nacional de Bomberos, la Unidad Nacional para la Gestión del Riesgo de Desastres y el gobierno nacional.
                            </p>
                            <p className="nosotros-historia-paragraph">
                                La subcomandante Maritza Barrionuevo Quiñonez, quien estuvo en el cargo desde 2010 hasta 2022, asumió la comandancia en 2023, impulsando una nueva etapa de crecimiento técnico, humano y estructural para la institución.
                            </p>
                            <p className="nosotros-historia-paragraph">
                                En 2024, bajo la administración del alcalde Edgar Ricardo, se iniciaron convenios para el fortalecimiento del personal, promoviendo formación, disciplina y organización. Ese mismo año, la cooperativa Crediservir, aliada desde 2016, donó herramientas y uniformes forestales, reafirmando su compromiso con el cuerpo de bomberos.
                            </p>
                            <p className="nosotros-historia-paragraph">
                                En 2025, se firmó un nuevo convenio con la alcaldía para fortalecer personal y equipos técnicos. Gracias a la gestión de la comandante Barrionuevo y alianzas con entidades locales e internacionales, se adquirieron equipos de respiración autónoma, un compresor para recarga de aire, y herramientas esenciales como la mandíbula de la vida.
                            </p>
                            <p className="nosotros-historia-paragraph">
                                Además, con el apoyo de la Dirección Nacional de Bomberos y autoridades regionales, se entregaron equipos especializados para atención de incendios forestales, aumentando la capacidad operativa del cuerpo.
                            </p>
                            <p className="nosotros-historia-paragraph">
                                Actualmente, el Cuerpo de Bomberos Voluntarios de San Alberto cuenta con 18 miembros activos, entre personal operativo y administrativo, comprometidos con la seguridad y bienestar de la comunidad. Su nivel técnico y organizativo lo ha consolidado como un referente regional en capacitación y fortalecimiento del sistema bomberil en el Cesar.
                            </p>
                        </div>
                    </div>

                    {/* Sección: Misión, Visión y Objetivos */}
                    <div className="accordion-item">
                         <button
                            className={`accordion-header ${expandedSections.misionVisionObjetivos ? 'active' : ''}`}
                            onClick={() => toggleSection('misionVisionObjetivos')}
                        >
                            Misión, Visión y Valores
                            <i className={`fas fa-chevron-down ${expandedSections.misionVisionObjetivos ? 'rotate' : ''}`}></i>
                        </button>
                        <div className={`accordion-content ${expandedSections.misionVisionObjetivos ? 'expanded' : ''}`}>
                            <div className="nosotros-mvv-grid">
                                <div className="nosotros-mvv-card nosotros-mvv-mission">
                                    <h3 className="nosotros-mvv-title">Misión</h3>
                                    <p className="nosotros-mvv-text">
                                        Proteger la vida, el patrimonio y el medio ambiente de la comunidad de San Alberto, a través de la atención oportuna y eficiente de emergencias, la prevención y la formación constante de nuestro personal, siempre actuando con compromiso y profesionalismo.
                                    </p>
                                </div>
                                <div className="nosotros-mvv-card nosotros-mvv-vision">
                                    <h3 className="nosotros-mvv-title">Visión</h3>
                                    <p className="nosotros-mvv-text">
                                        Ser una institución líder en la región, reconocida por su excelencia operativa, compromiso social y capacidad técnica, promoviendo una cultura de prevención y seguridad integral que sirva de modelo para otros cuerpos de bomberos.
                                    </p>
                                </div>
                                <div className="nosotros-mvv-card nosotros-mvv-values">
                                    <h3 className="nosotros-mvv-title">Valores</h3>
                                    <ul className="nosotros-mvv-list">
                                        <li><span className="nosotros-mvv-value-title">Compromiso:</span> Dedicación total a la seguridad de la comunidad.</li>
                                        <li><span className="nosotros-mvv-value-title">Disciplina:</span> Adherencia a los más altos estándares de rigor y orden.</li>
                                        <li><span className="nosotros-mvv-value-title">Trabajo en equipo:</span> Colaboración y cohesión para lograr objetivos comunes.</li>
                                        <li><span className="nosotros-mvv-value-title">Responsabilidad:</span> Actuar con ética y profesionalismo en cada intervención.</li>
                                        <li><span className="nosotros-mvv-value-title">Vocación de servicio:</span> Pasión por ayudar y proteger a los demás.</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ... Resto de las secciones del acordeón (Vehículos, Himno) ... */}

                     {/* Sección: Vehículos */}
                    <div className="accordion-item">
                        <button
                            className={`accordion-header ${expandedSections.vehiculos ? 'active' : ''}`}
                            onClick={() => toggleSection('vehiculos')}
                        >
                            Nuestros Vehículos
                            <i className={`fas fa-chevron-down ${expandedSections.vehiculos ? 'rotate' : ''}`}></i>
                        </button>
                        <div className={`accordion-content ${expandedSections.vehiculos ? 'expanded' : ''}`}>
                            <div className="vehiculos-grid">
                               <div className="vehiculo-card">
                                    <img src="https://placehold.co/400x250/2c3e50/ffffff?text=Maquina+Extintora" alt="Máquina Extintora" />
                                    <h3>Máquina Extintora</h3>
                                    <p>Vehículo principal para el combate de incendios, equipado con bomba de alta presión y gran capacidad de agua.</p>
                                </div>
                                <div className="vehiculo-card">
                                    <img src="https://placehold.co/400x250/3498db/ffffff?text=Carro+Tanque" alt="Carro Tanque" />
                                    <h3>Carro Tanque</h3>
                                    <p>Vehículo de apoyo con una cisterna de 5.000 litros para abastecimiento de agua en incendios prolongados.</p>
                                </div>
                                <div className="vehiculo-card">
                                    <img src="https://placehold.co/400x250/e67e22/ffffff?text=Camioneta+Despliegue+Rapido" alt="Camioneta de Despliegue Rápido" />
                                    <h3>Camioneta de Despliegue Rápido</h3>
                                    <p>Vehículo ágil para la primera respuesta en emergencias que requieren intervención rápida y equipos menores.</p>
                                </div>
                                <div className="vehiculo-card">
                                    <img src="https://placehold.co/400x250/1a252f/ffffff?text=Camioneta+Estacas+1" alt="Camioneta de Estacas 1" />
                                    <h3>Camioneta de Estacas (Unidad 1)</h3>
                                    <p>Utilizada para el transporte de personal, equipos de gran volumen y materiales en intervenciones.</p>
                                </div>
                                <div className="vehiculo-card">
                                    <img src="https://placehold.co/400x250/bdc3c7/000000?text=Camioneta+Estacas+2" alt="Camioneta de Estacas 2" />
                                    <h3>Camioneta de Estacas (Unidad 2)</h3>
                                    <p>Vehículo adicional de apoyo logístico y transporte de recursos para operaciones y emergencias.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    {/* Sección: Himno */}
                     <div className="accordion-item">
                        <button
                            className={`accordion-header ${expandedSections.himno ? 'active' : ''}`}
                            onClick={() => toggleSection('himno')}
                        >
                            Himno del Bombero Colombiano
                            <i className={`fas fa-chevron-down ${expandedSections.himno ? 'rotate' : ''}`}></i>
                        </button>
                        <div className={`accordion-content ${expandedSections.himno ? 'expanded' : ''}`}>
                             <div className="himno-content">
                                <h3>Himno Oficial del Bombero Colombiano</h3>
                                <p>
                                    ESTROFA I<br/>
                                    ABRIDNOS EL PASO, SONÓ LA SIRENA.<br/>
                                    CON LENGUAS DE FUEGO NOS LLAMA EL DEBER,<br/>
                                    EL ROSTRO TRANQUILO Y EL ALMA SERENA<br/>
                                    LA VIDA OFRENDAMOS CON HONDO PLACER.
                                </p>
                                {/* ... más estrofas ... */}
                                 <p>
                                    ESTROFA II<br/>
                                    LAS LLAMAS EXTIENDEN SUS FÚNEBRES ALAS;<br/>
                                    SE ESCUCHAN LAMENTOS DE ANGUSTIA Y DOLOR.<br/>
                                    ¡ARRIBA BOMBEROS! TENDED LAS ESCALAS,<br/>
                                    QUÉ IMPORTA LA VIDA SI QUEDA EL HONOR.
                                </p>
                                <p>
                                    ESTROFA III<br/>
                                    TENEMOS POR LEMA SERVIR A LOS HOMBRES;<br/>
                                    CUMPLAMOS GUSTOSOS LA NOBLE MISIÓN,<br/>
                                    EN MEDIO DE LLAMAS SE VEN NUESTROS NOMBRES<br/>
                                    AL PIE DEL ESCUDO DE LA ABNEGACIÓN.
                                </p>
                                <p>
                                    ESTROFA IV<br/>
                                    JAMÁS NOS DETIENEN PELIGROS NI HORRORES,<br/>
                                    SI NOBLES MANDATOS DEBEMOS CUMPLIR,<br/>
                                    Y SOMOS FELICES QUITANDO DOLORES,<br/>
                                    AL VER QUE POR OTROS DEBEMOS MORIR.
                                </p>
                                <p>
                                    ESTROFA V<br/>
                                    EL AGUA QUE SALTA GENTIL, ES HERMANA<br/>
                                    DE TODO BOMBERO SU HERMANA MAYOR,<br/>
                                    CON ELLA VOLVEMOS AL SON DE LA DIANA Y<br/>
                                    EN ELLA HEMOS PUESTO LA FE Y EL HONOR.
                                </p>
                                <p className="himno-link">
                                    Escucha el Himno Oficial aquí: <a href="https://www.youtube.com/watch?v=4Ma0VwLaGUU" target="_blank" rel="noopener noreferrer">Ver en YouTube</a>
                                </p>
                            </div>
                        </div>
                    </div>


                    {/* Sección: Talento Humano */}
                    <div className="accordion-item">
                        <button
                            className={`accordion-header ${expandedSections.talentoHumano ? 'active' : ''}`}
                            onClick={() => toggleSection('talentoHumano')}
                        >
                            Nuestro Talento Humano
                            <i className={`fas fa-chevron-down ${expandedSections.talentoHumano ? 'rotate' : ''}`}></i>
                        </button>
                        <div className={`accordion-content talento-contenido ${expandedSections.talentoHumano ? 'expanded' : ''}`}>
                            <div className="talento-scroll-controls">
                                <button
                                    type="button"
                                    className="talento-scroll-button"
                                    onClick={scrollToFullTeam}
                                >
                                    Ver a todo el talento humano
                                    <span className="talento-scroll-icon" aria-hidden="true">↓</span>
                                </button>
                            </div>
                            <div className="equipo-categorias" ref={talentoGridRef}>
                                {Object.entries(equipoCategorizado).map(([categoria, miembros]) => (
                                    <section key={categoria} className="equipo-categoria-container" aria-label={categoria}>
                                        <h3 className="equipo-categoria-title">
                                            {categoria}
                                        </h3>
                                        <div className="equipo-grid">
                                            {miembros.map((member) => (
                                                <button type="button" key={member.nombre}
                                                    className="miembro-card"
                                                    onClick={() => openModal(member)}
                                                >
                                                    <div className="miembro-foto-container">
                                                        <img
                                                            src={member.foto || avatarMiembro(member.nombre)}
                                                            alt={member.nombre}
                                                            className="miembro-foto"
                                                            onError={(e) => {
                                                                e.target.onerror = null;
                                                                e.target.src = avatarMiembro(member.nombre);
                                                            }}
                                                        />
                                                        {member.rangoIcono && (
                                                            <span className="miembro-rango-icon">
                                                                {member.rangoIcono}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <span className="miembro-nombre">{member.nombre}</span>
                                                    <span className="miembro-cargo">{member.cargo}</span>
                                                </button>
                                            ))}
                                        </div>
                                    </section>
                                ))}
                                <div ref={talentoBottomRef} aria-hidden="true"></div>
                            </div>
                        </div>
                    </div>

                </div> {/* Fin de accordion-sections-wrapper */}

                {/* Modal para información del miembro */}
                {selectedMember && (
                    <div className="modal-overlay" onClick={closeModal}>
                        <div className="modal-content" onClick={e => e.stopPropagation()}>
                            <button
                                onClick={closeModal}
                                className="modal-close-button"
                            >
                                &times;
                            </button>
                            <div className="modal-header">
                                <img
                                    src={selectedMember.foto || avatarMiembro(selectedMember.nombre)}
                                    alt={selectedMember.nombre}
                                    className="modal-foto"
                                    onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src = avatarMiembro(selectedMember.nombre);
                                    }}
                                />
                                <h3 className="modal-nombre">{selectedMember.nombre}</h3>
                                <p className="modal-cargo">{selectedMember.cargo}</p>
                            </div>
                            <p className="modal-biography">{selectedMember.biografia}</p>
                        </div>
                    </div>
                )}

                {/* Sección de Contacto */}
                <section className="nosotros-contacto-section">
                    <h2 className="nosotros-contacto-title">Contáctanos</h2>
                    <div className="nosotros-contacto-card">
                        <p className="nosotros-contacto-text">
                            ¿Tienes alguna pregunta o quieres saber más sobre nuestro trabajo? Estamos aquí para servir a la comunidad.
                        </p>
                        <a
                            href="mailto:info@bomberosanalberto.org"
                            className="nosotros-contacto-button"
                        >
                            Enviar Email
                        </a>
                        <p className="nosotros-contacto-social-text">
                            También puedes seguirnos en nuestras redes sociales para estar al tanto de nuestras últimas actividades y novedades.
                        </p>
                    </div>
                </section>
            </div>
        </div>
    );
}
