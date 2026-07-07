export function getSpeechRecognitionConstructor(win = window) {
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

