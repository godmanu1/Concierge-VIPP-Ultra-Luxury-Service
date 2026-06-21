/*
  CONTACT CONFIGURATION
  Replace these values before publishing.
  WhatsApp number: country code + number, digits only. Example Mexico: 5216241234567
*/
const SITE_CONFIG = {
  email: "hello@yourdomain.com",
  whatsappNumber: "",
  brandName: "Confidence Concierge VIPP"
};

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

function updateContactDetails() {
  $$('[data-contact-email]').forEach((element) => {
    element.textContent = SITE_CONFIG.email;
  });

  $$('[data-email-link]').forEach((link) => {
    link.textContent = SITE_CONFIG.email;
    link.href = `mailto:${SITE_CONFIG.email}`;
  });

  $$('[data-whatsapp-link]').forEach((link) => {
    if (SITE_CONFIG.whatsappNumber) {
      link.href = `https://wa.me/${SITE_CONFIG.whatsappNumber}`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else {
      link.href = "index.html#contact";
    }
  });
}

function initNavigation() {
  const header = $('.site-header');
  const toggle = $('.nav-toggle');
  const menu = $('#nav-menu');

  const updateHeader = () => {
    if (!header.classList.contains('solid')) {
      header.classList.toggle('scrolled', window.scrollY > 24);
    }
  };

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  if (!toggle || !menu) return;

  const closeMenu = () => {
    toggle.classList.remove('active');
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
    document.body.classList.remove('nav-open');
  };

  toggle.addEventListener('click', () => {
    const willOpen = !menu.classList.contains('open');
    toggle.classList.toggle('active', willOpen);
    menu.classList.toggle('open', willOpen);
    toggle.setAttribute('aria-expanded', String(willOpen));
    toggle.setAttribute('aria-label', willOpen ? 'Close navigation' : 'Open navigation');
    document.body.classList.toggle('nav-open', willOpen);
  });

  $$('a', menu).forEach((link) => link.addEventListener('click', closeMenu));
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
}

function initRevealAnimations() {
  const elements = $$('.reveal');

  if (!('IntersectionObserver' in window)) {
    elements.forEach((element) => element.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px' });

  elements.forEach((element) => observer.observe(element));
}

function initServiceLinks() {
  const serviceSelect = $('#service-select');
  if (!serviceSelect) return;

  $$('[data-service]').forEach((link) => {
    link.addEventListener('click', () => {
      serviceSelect.value = link.dataset.service || '';
    });
  });
}

function createRequestText(formData) {
  const fields = {
    Name: formData.get('name'),
    Email: formData.get('email'),
    Phone: formData.get('phone'),
    Service: formData.get('service'),
    Date: formData.get('date'),
    Guests: formData.get('guests'),
    Details: formData.get('message')
  };

  return Object.entries(fields)
    .filter(([, value]) => String(value || '').trim())
    .map(([label, value]) => `${label}: ${value}`)
    .join('\n');
}

function initRequestForm() {
  const form = $('#request-form');
  const status = $('#form-status');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const requestText = createRequestText(formData);
    const subject = encodeURIComponent(`${formData.get('service')} request — ${formData.get('name')}`);
    const body = encodeURIComponent(`Hello ${SITE_CONFIG.brandName},\n\nI would like assistance with the following request:\n\n${requestText}\n\nThank you.`);

    if (SITE_CONFIG.whatsappNumber) {
      const whatsappText = encodeURIComponent(`Hello ${SITE_CONFIG.brandName}. I would like assistance with:\n\n${requestText}`);
      window.open(`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${whatsappText}`, '_blank', 'noopener,noreferrer');
      status.textContent = 'Your WhatsApp request has been prepared in a new window.';
    } else {
      window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
      status.textContent = 'Your email app should open with the request already prepared.';
    }
  });
}

function initChat() {
  const launcher = $('#chat-launcher');
  const panel = $('#concierge-chat');
  const closeButton = $('#chat-close');
  const chatBody = $('#chat-body');
  const chatForm = $('#chat-form');
  const chatInput = $('#chat-input');
  const quickReplies = $('#quick-replies');

  if (!launcher || !panel || !chatBody || !chatForm || !chatInput) return;

  let selectedService = '';
  let messageCount = 0;

  const scrollChat = () => {
    chatBody.scrollTop = chatBody.scrollHeight;
  };

  const addMessage = (text, type = 'bot', allowHtml = false) => {
    const message = document.createElement('div');
    message.className = `message ${type}`;
    if (allowHtml) message.innerHTML = text;
    else message.textContent = text;
    chatBody.appendChild(message);
    scrollChat();
  };

  const openChat = () => {
    panel.classList.add('open');
    panel.setAttribute('aria-hidden', 'false');
    launcher.setAttribute('aria-expanded', 'true');
    document.body.classList.add('chat-open');
    setTimeout(() => chatInput.focus(), 180);
  };

  const closeChat = () => {
    panel.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
    launcher.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('chat-open');
    launcher.focus();
  };

  launcher.addEventListener('click', openChat);
  closeButton?.addEventListener('click', closeChat);

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && panel.classList.contains('open')) closeChat();
  });

  quickReplies?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-chat-service]');
    if (!button) return;

    selectedService = button.dataset.chatService;
    addMessage(selectedService, 'user');
    quickReplies.remove();
    setTimeout(() => {
      addMessage(`Excellent. Please type the preferred date, number of guests, pickup or property location, and any important preferences for your ${selectedService.toLowerCase()} request.`);
    }, 350);
  });

  chatForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = chatInput.value.trim();
    if (!text) return;

    addMessage(text, 'user');
    chatInput.value = '';
    messageCount += 1;

    setTimeout(() => {
      const combinedText = `${selectedService ? `Service: ${selectedService}\n` : ''}Request: ${text}`;
      const encoded = encodeURIComponent(`Hello ${SITE_CONFIG.brandName}. ${combinedText}`);
      let actionLink;

      if (SITE_CONFIG.whatsappNumber) {
        actionLink = `<a href="https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}" target="_blank" rel="noopener noreferrer">Continue securely on WhatsApp →</a>`;
      } else {
        const emailSubject = encodeURIComponent('Concierge request');
        actionLink = `<a href="mailto:${SITE_CONFIG.email}?subject=${emailSubject}&body=${encoded}">Continue by email →</a>`;
      }

      const response = messageCount === 1
        ? `Thank you. I have prepared your request. ${actionLink}`
        : `Your additional note is ready. ${actionLink}`;

      addMessage(response, 'bot', true);
    }, 450);
  });
}

function initDateInput() {
  const dateInput = $('input[type="date"]');
  if (!dateInput) return;
  const today = new Date();
  const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split('T')[0];
  dateInput.min = localDate;
}

function init() {
  updateContactDetails();
  initNavigation();
  initRevealAnimations();
  initServiceLinks();
  initRequestForm();
  initChat();
  initDateInput();

  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();
}

document.addEventListener('DOMContentLoaded', init);
