const express = require('express');
const path = require('path');
const fs = require('fs');
const multer = require('multer');
const nodemailer = require('nodemailer');
const app = express();
const PORT = 3000;

// Configuración de multer para subida de archivos
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = 'public/uploads/';
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ 
  storage: storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Solo se permiten archivos de imagen'));
    }
  },
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB límite
  }
});

// Configuración del servidor
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Datos de la universidad
const universityData = {
  universityInfo: {
    name: "Universidad Excelencia",
    shortName: "UNEX",
    mission: "Formar profesionales de excelencia con valores éticos, espíritu crítico y compromiso social para transformar positivamente nuestra sociedad.",
    vision: "Ser la universidad líder en educación superior, reconocida por su excelencia académica, investigación innovadora y contribución al desarrollo sostenible.",
    history: "Fundada en 1985 con el compromiso de ofrecer educación de calidad. Más de 35 años formando profesionales exitosos.",
    location: "Av. Universidad #123, Ciudad Académica",
    phone: "+1 (555) 123-4567",
    email: "info@unex.edu",
    founded: "1985"
  },
  careers: [
    {
      id: 1,
      name: "Sistemas informaticos",
      shortName: "Ing. Sistemas",
      description: "Formación integral en desarrollo de software, inteligencia artificial, ciberseguridad y tecnologías emergentes. Prepara para los desafíos de la industria 4.0.",
      duration: "3 años (6 semestres)",
      subjects: ["Programación Avanzada", "Base de Datos", "Redes y Telecomunicaciones", "Inteligencia Artificial", "Desarrollo Web Full Stack", "Ciberseguridad", "Cloud Computing"],
      cost: { inscription: 2800, monthly: 500 },
      image: "ingenieria-sistemas.jpg",
      highlights: ["Laboratorios de última generación", "Convenios con empresas tech internacionales", "Certificaciones Microsoft y Cisco", "Bolsa de trabajo exclusiva"],
      schedule: "Matutino: 7:00 AM - 1:00 PM",
      vacancies: 45,
      icon: "fas fa-laptop-code"
    },
    {
      id: 2,
      name: "Administración de Empresas",
      shortName: "Admin. Empresas",
      description: "Desarrolla habilidades de liderazgo, gestión estratégica y emprendimiento en un entorno globalizado. Formamos líderes empresariales del mañana.",
      duration: "3 años (6 semestres)",
      subjects: ["Contabilidad Gerencial", "Marketing Digital", "Finanzas Corporativas", "Emprendimiento", "Gestión Estratégica", "Comercio Internacional", "Analítica de Negocios"],
      cost: { inscription: 2500, monthly: 450  },
      image: "administracion.jpg",
      highlights: ["Simuladores empresariales avanzados", "Programas de intercambio internacional", "Ferias de empleo con empresas top", "Consultoría real a empresas"],
      schedule: "Vespertino: 2:00 PM - 8:00 PM",
      vacancies: 60,
      icon: "fas fa-chart-line"
    },
    {
      id: 3,
      name: "Comercio interncional",
      shortName: "Comercio Int.",
      description: "Formación médica de excelencia con enfoque en investigación científica, atención humanizada y tecnología médica de vanguardia.",
      duration: "3 años (6 semestres)",
      subjects: ["Anatomía Humana", "Fisiología", "Farmacología", "Cirugía", "Medicina Interna", "Pediatría", "Ginecología", "Psiquiatría"],
      cost: { inscription: 3200 , monthly: 600 },
      image: "medicina.jpg",
      highlights: ["Hospital escuela propio", "Investigación clínica", "Rotaciones internacionales", "Tecnología médica avanzada"],
      schedule: "Matutino: 7:00 AM - 3:00 PM",
      vacancies: 35,
      icon: "fas fa-stethoscope"
    },
    {
      id: 4,
      name: "Diseño grafico",
      shortName: "Diseño Grafico",
      description: "Formación jurídica integral con enfoque en litigación, consultoría y asesoría legal. Desarrolla competencias para el ejercicio profesional exitoso.",
      duration: "2 años (4 semestres)",
      subjects: ["Diseño de flayers", "Diseño de Penal", "Elaboracion de afiches", "Diseño de recreativos", "Manejo de herramientas digitales", "Ética laboral", "Diseño de pancartas"],
      cost: { inscription: 2600, monthly: 480 },
      image: "derecho.jpg",
      highlights: ["Clínicas jurídicas gratuitas", "Simulacros de juicios", "Convenios con despachos legales", "Participación en competencias internacionales"],
      schedule: "Vespertino: 2:00 PM - 8:00 PM",
      vacancies: 50,
      icon: "fas fa-balance-scale"
    },
    {
      id: 5,
      name: "Contaduria general",
      shortName: "Contaduria",
      description: "Formación creativa y técnica para diseñar espacios innovadores, sostenibles y funcionales que mejoren la calidad de vida.",
      duration: "3 años (6 semestres)",
      subjects: ["Diseño Arquitectónico", "Construcción Sustentable", "Urbanismo", "Historia de la Contaduria", "Instalaciones", "Maquetación Digital"],
      cost: { inscription: 2700, monthly: 520 },
      image: "arquitectura.jpg",
      highlights: ["Talleres de diseño equipados", "Visitas a obras en construcción", "Software especializado (AutoCAD, Revit)", "Concursos nacionales"],
      schedule: "Mixto: 8:00 AM - 4:00 PM",
      vacancies: 40,
      icon: "fas fa-drafting-compass"
    },
    {
      id: 6,
      name: "Secretariado ejecutivo",
      shortName: "Secretariado",
      description: "Formación científica para comprender, evaluar e intervenir en procesos psicológicos y conductuales en diversos contextos.",
      duration: "3 años (6 semestres)",
      subjects: ["Psicología General", "Psicopatología", "Evaluación Psicológica", "Terapias Cognitivo-Conductuales", "Neuropsicología", "Psicología Social"],
      cost: { inscription: 2400, monthly: 470 },
      image: "psicologia.jpg",
      highlights: ["Clínicas de atención psicológica", "Laboratorio de neurociencias", "Prácticas supervisadas", "Programas de intervención comunitaria"],
      schedule: "Matutino: 8:00 AM - 2:00 PM",
      vacancies: 55,
      icon: "fas fa-brain"
    },
    {
      id: 7,
      name: "Marketing y publicidad",
      shortName: "Marketing",
      description: "Formación integral en producción de contenidos, gestión de medios y comunicación estratégica para el entorno digital.",
      duration: "2 años (4 semestres)",
      subjects: ["Redacción Periodística", "Producción Audiovisual", "Comunicación Digital", "Fotografía", "Relaciones Públicas", "Marketing de Contenidos"],
      cost: { inscription: 2350, monthly: 460 },
      image: "comunicacion.jpg",
      highlights: ["Estudios de televisión y radio", "Equipos de última generación", "Medios universitarios propios", "Pasantías en medios reconocidos"],
      schedule: "Matutino: 8:00 AM - 2:00 PM",
      vacancies: 65,
      icon: "fas fa-broadcast-tower"
    },
    {
      id: 8,
      name: "Turismo y hoteleria",
      shortName: "Turismo",
      description: "Formación en gestión financiera, auditoría y contabilidad para optimizar recursos y garantizar transparencia en organizaciones.",
      duration: "2 años (4 semestres)",
      subjects: ["Contabilidad General", "Auditoría", "Costos y Presupuestos", "Fiscal", "Finanzas Corporativas", "Control Interno"],
      cost: { inscription: 2250 , monthly: 440 },
      image: "contaduria.jpg",
      highlights: ["Software contable especializado", "Simuladores empresariales", "Certificaciones profesionales", "Bolsa de trabajo con firmas contables"],
      schedule: "Vespertino: 2:00 PM - 8:00 PM",
      vacancies: 70,
      icon: "fas fa-calculator"
    }
  ],
  schedules: {
    administration: {
      days: "Lunes a Viernes",
      hours: "8:00 AM - 6:00 PM",
      saturday: "Sábados: 9:00 AM - 1:00 PM"
    },
    library: {
      days: "Lunes a Domingo",
      hours: "7:00 AM - 10:00 PM"
    }
  },
  banners: [
    {
      id: 1,
      title: "Inscripciones Abiertas 2024",
      subtitle: "Tu futuro comienza aquí",
      description: "Más de 15,000 egresados exitosos te esperan",
      image: "/images/banner1.jpg",
      active: true,
      link: "/inscripciones",
      buttonText: "¡Inscríbete Ahora!"
    }
  ],
  flyers: [
    {
      id: 1,
      title: "Inscripciones Abiertas 2024",
      description: "No pierdas la oportunidad de estudiar en la mejor universidad. Más de 15,000 egresados exitosos.",
      image: "/images/flyers/inscripciones-2024.jpg",
      date: "Hasta el 30 de Enero",
      category: "Admisiones",
      icon: "fas fa-user-plus"
    },
    {
      id: 2,
      title: "Becas Académicas",
      description: "Postula a nuestro programa de becas hasta 100%. Excelencia académica, deportiva y cultural.",
      image: "/images/flyers/becas-2024.jpg",
      date: "Convocatoria abierta",
      category: "Becas",
      icon: "fas fa-graduation-cap"
    },
    {
      id: 3,
      title: "Jornada de Puertas Abiertas",
      description: "Ven y conoce nuestras instalaciones, laboratorios y habla con nuestros profesores.",
      image: "/images/flyers/jornada-puertas-abiertas.jpg",
      date: "15 de Enero - 10:00 AM",
      category: "Eventos",
      icon: "fas fa-door-open"
    },
    {
      id: 4,
      title: "Programas Internacionales",
      description: "Intercambios estudiantiles y convenios con universidades de todo el mundo.",
      image: "/images/flyers/programas-internacionales.jpg",
      date: "Inscripciones permanentes",
      category: "Internacional",
      icon: "fas fa-globe-americas"
    }
  ],
  stats: {
    students: 8500,
    graduates: 15600,
    employment: 94,
    satisfaction: 96,
    programs: 25
  },
  contact: {
    address: "Av. Universidad #123, Ciudad Académica",
    phone: "+1 (555) 123-4567",
    email: "info@unex.edu",
    admissionEmail: "admisiones@unex.edu",
    emergency: "+1 (555) 987-6543"
  }
};

// Middleware para pasar datos a todas las vistas
app.use((req, res, next) => {
  res.locals.data = universityData;
  next();
});

// Rutas principales
app.get('/', (req, res) => {
  res.render('pages/index', { 
    title: 'Inicio - Universidad Excelencia',
    activePage: 'home'
  });
});

app.get('/carreras', (req, res) => {
  res.render('pages/careers', { 
    title: 'Carreras Universitarias',
    activePage: 'careers'
  });
});

app.get('/carrera/:id', (req, res) => {
  const careerId = parseInt(req.params.id);
  const career = universityData.careers.find(c => c.id === careerId);
  if (!career) {
    return res.status(404).render('pages/404', { 
      title: 'Carrera No Encontrada',
      activePage: 'careers'
    });
  }
  res.render('pages/career-detail', { 
    title: career.name + ' - UNEX',
    career: career,
    activePage: 'careers'
  });
});

app.get('/inscripciones', (req, res) => {
  res.render('pages/inscriptions', { 
    title: 'Proceso de Inscripción',
    activePage: 'inscriptions'
  });
});

app.get('/horarios', (req, res) => {
  res.render('pages/schedules', { 
    title: 'Horarios y Contacto',
    activePage: 'schedules'
  });
});

app.get('/nosotros', (req, res) => {
  res.render('pages/about', { 
    title: 'Sobre Nosotros',
    activePage: 'about'
  });
});

app.get('/contacto', (req, res) => {
  res.render('pages/contact', { 
    title: 'Contacto',
    activePage: 'contact'
  });
});

app.get('/flyers', (req, res) => {
  res.render('pages/flyers', { 
    title: 'Flyers Promocionales',
    activePage: 'flyers'
  });
});

// API endpoints
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, phone, career, message, type } = req.body;
    
    // Validación básica
    if (!name || !email || !message) {
      return res.status(400).json({ 
        success: false, 
        message: 'Por favor completa todos los campos requeridos' 
      });
    }

    // Simular envío de email
    console.log('📧 Nuevo mensaje de contacto:', { 
      name, email, phone, career, message, type,
      timestamp: new Date().toISOString()
    });

    // Simular procesamiento
    await new Promise(resolve => setTimeout(resolve, 1000));

    res.json({ 
      success: true, 
      message: 'Mensaje enviado correctamente. Nos pondremos en contacto contigo pronto.' 
    });

  } catch (error) {
    console.error('Error en contacto:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error interno del servidor. Por favor intenta nuevamente.' 
    });
  }
});

app.post('/api/inscription', async (req, res) => {
  try {
    const { 
      nombre, 
      apellido, 
      email, 
      telefono, 
      carrera, 
      documento, 
      fecha_nacimiento,
      direccion,
      ciudad 
    } = req.body;

    // Validación de campos requeridos
    const requiredFields = ['nombre', 'apellido', 'email', 'telefono', 'carrera'];
    const missingFields = requiredFields.filter(field => !req.body[field]);
    
    if (missingFields.length > 0) {
      return res.status(400).json({ 
        success: false, 
        message: `Faltan campos requeridos: ${missingFields.join(', ')}` 
      });
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Por favor ingresa un email válido' 
      });
    }

    // Simular procesamiento de inscripción
    console.log('📝 Nueva pre-inscripción:', {
      nombre,
      apellido,
      email,
      telefono,
      carrera,
      documento,
      fecha_nacimiento,
      direccion,
      ciudad,
      timestamp: new Date().toISOString(),
      ip: req.ip
    });

    // Simular guardado en base de datos
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Generar número de solicitud
    const solicitudId = 'UNEX-' + Date.now();

    res.json({ 
      success: true, 
      message: '¡Pre-inscripción exitosa!',
      data: {
        solicitudId: solicitudId,
        nextSteps: [
          'Revisa tu email para confirmar la pre-inscripción',
          'Presenta documentación en admisiones',
          'Programa tu entrevista personal',
          'Realiza el pago de inscripción'
        ]
      }
    });

  } catch (error) {
    console.error('Error en inscripción:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error al procesar la inscripción. Por favor intenta nuevamente.' 
    });
  }
});

// Manejo de errores 404
app.use((req, res) => {
  res.status(404).render('pages/404', { 
    title: 'Página No Encontrada',
    activePage: ''
  });
});

// Manejo de errores global
app.use((error, req, res, next) => {
  console.error('Error global:', error);
  res.status(500).render('pages/500', { 
    title: 'Error del Servidor',
    activePage: '',
    error: process.env.NODE_ENV === 'development' ? error : {}
  });
});

app.listen(PORT, () => {
  console.log(`🎓 Servidor Universidad Excelencia corriendo en: http://localhost:${PORT}`);
  console.log(`📚 Carreras disponibles: ${universityData.careers.length}`);
  console.log(`📍 ${universityData.universityInfo.location}`);
});