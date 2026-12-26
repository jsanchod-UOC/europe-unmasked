/**
 * Europe Unmasked: The Great Mystery Quest
 * Configuración compartida para el recuadro de contacto del profesorado.
 * Lee los cambios guardados desde admin.html (localStorage) y, si no existen,
 * utiliza los valores por defecto definidos aquí.
 */

const DEFAULT_TEACHER_CONTACT = {
  title: 'Interested in joining? Get in touch!',
  description:
    'Partner schools, confirmed dates, and registration details will be published here as the project opens. Reach out to join our international collaboration.',
  email: 'placeholder@etwinning-project.org',
  etwinningLink: 'https://school-education.ec.europa.eu/',
  etwinningLabel: 'Visit eTwinning Project Page',
  buttonText: 'Contact Coordinator'
};

const CONFIG_STORAGE_KEY = 'europe_unmasked_teacher_contact';

/**
 * Devuelve la configuración activa combinando los valores por defecto
 * con los que se hayan guardado desde admin.html.
 */
function getTeacherContactConfig() {
  try {
    const saved = localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!saved) return { ...DEFAULT_TEACHER_CONTACT };
    return { ...DEFAULT_TEACHER_CONTACT, ...JSON.parse(saved) };
  } catch (error) {
    console.warn('No se pudo leer la configuración guardada:', error);
    return { ...DEFAULT_TEACHER_CONTACT };
  }
}

/**
 * Guarda una nueva configuración en localStorage.
 */
function saveTeacherContactConfig(newConfig) {
  localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(newConfig));
}

/**
 * Restaura los valores por defecto.
 */
function resetTeacherContactConfig() {
  localStorage.removeItem(CONFIG_STORAGE_KEY);
  return { ...DEFAULT_TEACHER_CONTACT };
}