// analytics/SessionAnalyser.js
import { drawHeatPoint } from './Heatmap.js';

class SessionAnalyser {
  constructor(analytics) {
    this.analytics = analytics;
    this.sessionEvents = [];
    this.clickCount = 0;
    this.lastClickTime = Date.now();
    this.init();
  }

  init() {
    this.setupClickTracking();
    this.setupIdleTracking();
    this.setupScrollTracking();
    this.setupFormTracking();
  }

  logEvent(type, details) {
    const timestamp = new Date().toISOString();
    const eventData = { type, details, timestamp };
    this.sessionEvents.push(eventData);

    if (this.analytics && this.analytics.trackEvent) {
      this.analytics.trackEvent(type, details);
    }
  }

  setupClickTracking() {
    document.addEventListener('click', (e) => {
      const now = Date.now();
      if (now - this.lastClickTime < 2000) this.clickCount++;
      else this.clickCount = 1;
      this.lastClickTime = now;

      if (this.clickCount >= 5) {
        this.logEvent('rage_click', { element: e.target.tagName, x: e.clientX, y: e.clientY });
        this.clickCount = 0;
      } else {
        this.logEvent('click', { element: e.target.tagName, x: e.clientX, y: e.clientY });
      }

      drawHeatPoint(e.clientX, e.clientY);
    });
  }

  setupIdleTracking() {
    let idleTimeout;
    const resetIdleTimer = () => {
      clearTimeout(idleTimeout);
      idleTimeout = setTimeout(() => {
        this.logEvent('idle', { message: 'User idle for 10s' });
      }, 10000);
    };

    document.addEventListener('mousemove', resetIdleTimer);
    document.addEventListener('keydown', resetIdleTimer);
  }

  setupScrollTracking() {
    document.addEventListener('scroll', () => {
      const scrollPercent = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
      this.logEvent('scroll', { scrollPercent });
    });
  }

  setupFormTracking() {
    const forms = document.querySelectorAll('form');
    forms.forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const errors = [];
        form.querySelectorAll('input').forEach(input => {
          if (!input.checkValidity()) errors.push(input.placeholder);
        });
        if (errors.length > 0) this.logEvent('formError', { errors });
        else this.logEvent('formSubmit', { message: 'Form submitted successfully' });
      });
    });
  }
}

export default SessionAnalyser;
