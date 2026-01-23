export const openChatWidgetEvent = () => {
  window.dispatchEvent(new CustomEvent("open-contact-widget"));
};
