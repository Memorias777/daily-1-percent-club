import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Screen } from '../components/Screen';
import { colors } from '../theme';

const CONTACT = 'memixveloz@gmail.com';

const SECTIONS = [
  [
    'Qué guarda la app',
    'Las fotos que tomas o eliges, tus notas, la categoría, la fecha, tu racha y tu preferencia de privacidad.',
  ],
  [
    'Dónde se guarda',
    'Solo en tu dispositivo (en la versión web, en el almacenamiento de tu navegador). No se envía a ningún servidor: la app no tiene cuentas, anuncios ni analítica, y no vendemos ni compartimos datos. La versión web se aloja en GitHub Pages, que puede registrar datos técnicos de la visita, como tu dirección IP.',
  ],
  [
    'Permisos',
    'Cámara, para tomar la foto del día. Para usar una foto que ya tienes, eliges solo esa imagen en el selector del sistema.',
  ],
  [
    'Cómo borrar tus datos',
    'En Círculo, "Borrar todos mis datos". También se eliminan al desinstalar la app o al borrar los datos del sitio en tu navegador. No podemos recuperarlos: no tenemos copia.',
  ],
  [
    'Cambios futuros',
    'Si se añaden copias de seguridad en Google Drive o la opción de compartir hitos, serán voluntarias y esta política se actualizará antes.',
  ],
  ['Contacto', CONTACT],
];

export default function PrivacyScreen() {
  return (
    <Screen edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable
          accessibilityRole="button"
          hitSlop={12}
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}>
          <Text style={styles.back}>Volver</Text>
        </Pressable>
        <Text style={styles.title}>Política de privacidad</Text>
        <Text style={styles.muted}>1% · Guillermo Veloz · Última actualización: 25 de diciembre de 2026</Text>
        {SECTIONS.map(([heading, body]) => (
          <View key={heading} style={styles.section}>
            <Text style={styles.heading}>{heading}</Text>
            <Text style={styles.body} selectable>
              {body}
            </Text>
          </View>
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 24, gap: 16 },
  back: { color: colors.accent, fontSize: 16 },
  title: { color: colors.text, fontSize: 28, fontWeight: '700' },
  muted: { color: colors.muted, fontSize: 13 },
  section: { gap: 6 },
  heading: { color: colors.text, fontSize: 16, fontWeight: '700' },
  body: { color: colors.muted, lineHeight: 22 },
});
