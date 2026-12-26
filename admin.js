/**
 * Europe Unmasked: The Great Mystery Quest
 * Lógica del panel admin.html para editar y previsualizar el recuadro
 * "Interested in joining? Get in touch!".
 */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('admin-contact-form');
  if (!form) return;

  const fields = {
    title: document.getElementById('cfg-title'),
    description: document.getElementById('cfg-description'),
    email: document.getElementById('cfg-email'),
    buttonText: document.getElementById('cfg-button-text'),
    etwinningLink: document.getElementById('cfg-etwinning-link'),
    etwinningLabel: document.getElementById('cfg-etwinning-label')
  };

  const preview = {
    title: document.getElementById('preview-title'),
    description: document.getElementById('preview-description'),
    emailBtn: document.getElementById('preview-email-btn'),
    linkBtn: document.getElementById('preview-link-btn')
  };

  const statusEl = document.getElementById('admin-status');
  const resetBtn = document.getElementById('reset-config-btn');
  const codeOutput = document.getElementById('generated-config-code');
  const copyBtn = document.getElementById('copy-config-btn');
  const downloadBtn = document.getElementById('download-config-btn');
  const exportStatusEl = document.getElementById('export-status');

  function escapeJsString(value) {
    return String(value || '')
      .replace(/\\/g, '\\\\')
      .replace(/'/g, "\\'")
      .replace(/\r?\n/g, '\\n');
  }

  function buildConfigFileContent(config) {
    return `/**
 * Europe Unmasked: The Great Mystery Quest
 * Configuración compartida para el recuadro de contacto del profesorado.
 */

const DEFAULT_TEACHER_CONTACT = {
  title: '${escapeJsString(config.title)}',
  description: '${escapeJsString(config.description)}',
  email: '${escapeJsString(config.email)}',
  etwinningLink: '${escapeJsString(config.etwinningLink)}',
  etwinningLabel: '${escapeJsString(config.etwinningLabel)}',
  buttonText: '${escapeJsString(config.buttonText)}'
};

const CONFIG_STORAGE_KEY = 'europe_unmasked_teacher_contact';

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

function saveTeacherContactConfig(newConfig) {
  localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(newConfig));
}

function resetTeacherContactConfig() {
  localStorage.removeItem(CONFIG_STORAGE_KEY);
  return { ...DEFAULT_TEACHER_CONTACT };
}
`;
  }

  function populateForm(config) {
    fields.title.value = config.title || '';
    fields.description.value = config.description || '';
    fields.email.value = config.email || '';
    fields.buttonText.value = config.buttonText || '';
    fields.etwinningLink.value = config.etwinningLink || '';
    fields.etwinningLabel.value = config.etwinningLabel || '';
    updatePreview(config);
  }

  function readForm() {
    return {
      title: fields.title.value.trim(),
      description: fields.description.value.trim(),
      email: fields.email.value.trim(),
      buttonText: fields.buttonText.value.trim(),
      etwinningLink: fields.etwinningLink.value.trim(),
      etwinningLabel: fields.etwinningLabel.value.trim()
    };
  }

  function updatePreview(config) {
    preview.title.textContent = config.title || 'Interested in joining? Get in touch!';
    preview.description.textContent = config.description || '';
    preview.emailBtn.textContent = config.buttonText || 'Contact Coordinator';
    preview.emailBtn.href = config.email ? `mailto:${config.email}` : '#';
    preview.emailBtn.style.display = config.email ? 'inline-flex' : 'none';

    preview.linkBtn.textContent = config.etwinningLabel || 'Visit eTwinning Page';
    preview.linkBtn.href = config.etwinningLink || '#';
    preview.linkBtn.style.display = config.etwinningLink ? 'inline-flex' : 'none';

    if (codeOutput) {
      codeOutput.value = buildConfigFileContent(config);
    }
  }

  function showStatus(message, targetEl = statusEl) {
    if (!targetEl) return;
    targetEl.textContent = message;
    setTimeout(() => {
      targetEl.textContent = '';
    }, 4000);
  }

  // Cargar configuración inicial
  populateForm(getTeacherContactConfig());

  // Actualizar vista previa en tiempo real
  Object.values(fields).forEach((input) => {
    input.addEventListener('input', () => updatePreview(readForm()));
  });

  // Guardar cambios
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const updated = readForm();
    saveTeacherContactConfig(updated);
    updatePreview(updated);
    showStatus('✓ Changes saved! Open index.html#teachers to see them live.');
  });

  // Restablecer valores por defecto
  resetBtn.addEventListener('click', () => {
    const defaults = resetTeacherContactConfig();
    populateForm(defaults);
    showStatus('↺ Default values restored.');
  });

  // Copiar código de config.js
  if (copyBtn && codeOutput) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(codeOutput.value);
        showStatus('✓ config.js copied to clipboard!', exportStatusEl);
      } catch (error) {
        codeOutput.select();
        document.execCommand('copy');
        showStatus('✓ config.js copied to clipboard!', exportStatusEl);
      }
    });
  }

  // Descargar archivo config.js
  if (downloadBtn && codeOutput) {
    downloadBtn.addEventListener('click', () => {
      const blob = new Blob([codeOutput.value], { type: 'text/javascript;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'config.js';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showStatus('✓ config.js downloaded!', exportStatusEl);
    });
  }
});