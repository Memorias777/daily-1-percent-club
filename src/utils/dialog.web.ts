// Alert.alert no hace nada en react-native-web: usamos los diálogos del navegador.
export function notify(title: string, message: string): void {
  window.alert(`${title}\n\n${message}`);
}

export function confirm(title: string, message: string, _action: string): Promise<boolean> {
  return Promise.resolve(window.confirm(`${title}\n\n${message}`));
}
