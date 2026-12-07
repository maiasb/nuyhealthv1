import { useSyncExternalStore } from 'react';

const semAssinatura = () => () => {};

/*
 * false no HTML pré-renderizado do build e no render da hidratação; true logo em seguida, só no navegador.
 * Para o que depende do aparelho ou do document e muda o HTML: o React refaz o render depois de hidratar,
 * sem erro de hidratação (o getServerSnapshot vale para o build e para a hidratação).
 */
export const useHidratado = () => useSyncExternalStore(semAssinatura, () => true, () => false);
