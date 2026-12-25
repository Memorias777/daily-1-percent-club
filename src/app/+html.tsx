import { ScrollViewStyleReset, useServerDocumentContext } from 'expo-router/html';
import type { PropsWithChildren } from 'react';

import { colors } from '../theme';

const DESCRIPTION = 'Tu diario visual de disciplina: una foto y una nota al día. Sin likes, sin cuenta.';

// Solo web: HTML base de todas las páginas
export default function Root({ children }: PropsWithChildren) {
  // Desde SDK 58 hay que insertar headNodes y bodyNodes: ahí van el CSS y el JavaScript.
  const { bodyAttributes, bodyNodes, htmlAttributes, headNodes } = useServerDocumentContext();
  return (
    <html {...htmlAttributes} lang="es-MX">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content={colors.background} />
        <meta name="description" content={DESCRIPTION} />
        <meta property="og:title" content="1% · Diario de disciplina" />
        <meta property="og:description" content={DESCRIPTION} />
        <title>1%</title>
        <style dangerouslySetInnerHTML={{ __html: `body{background:${colors.background}}` }} />
        <ScrollViewStyleReset />
        {headNodes}
      </head>
      <body {...bodyAttributes}>
        {children}
        {bodyNodes}
      </body>
    </html>
  );
}
