import { useCallback, useEffect, useRef, useState } from 'react';
import { LinkLogin } from './ui';

const nav = [['#modalidades', 'Modalidades'], ['#premium', 'Planos'], ['#parceiros', 'Parceiros'], ['#explore', 'Explore'], ['#loja', 'Loja'], ['#duvidas', 'Dúvidas']];

/* Menu do celular (abaixo de 1024 px): folha em tela cheia com os destinos e o cadastro.
   Fica fora do <header> porque o cabeçalho ganha backdrop-filter, que prenderia o position:fixed. */
function Folha({ aberta, fechar }: { aberta: boolean; fechar: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!aberta) return;
    const el = ref.current!;
    el.querySelector<HTMLElement>('button')?.focus();
    document.documentElement.style.overflow = 'hidden';
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') fechar();
      if (e.key !== 'Tab') return;
      const f = [...el.querySelectorAll<HTMLElement>('a,button')], a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    };
    // o cadastro abre o formulário (nuy-contato.js), que interrompe o clique antes do React: fecha pelo evento do modal
    const modal = (e: Event) => { if ((e as CustomEvent).detail) fechar(); };
    document.addEventListener('keydown', tecla);
    document.addEventListener('nuy:modal', modal);
    return () => { document.removeEventListener('keydown', tecla); document.removeEventListener('nuy:modal', modal); document.documentElement.style.overflow = ''; };
  }, [aberta, fechar]);
  return (
    <div ref={ref} id="menu-folha" className={`folha lg:hidden ${aberta ? 'aberta' : ''}`} role="dialog" aria-modal="true" aria-label="Menu" hidden={!aberta}>
      <button type="button" className="bt bt-linha absolute top-3 right-lado min-h-11 px-4 text-[.85rem]" onClick={fechar}>Fechar</button>
      <nav aria-label="Menu" className="grid">
        {nav.map(([href, rotulo]) => <a key={href} className="folha-link" href={href} onClick={fechar}>{rotulo}</a>)}
        <a className="folha-link" href="#contato" onClick={fechar}>Contato</a>
      </nav>
      <div className="mt-8 grid gap-3">
        <LinkLogin className="bt bt-claro">Quero praticar</LinkLogin>
        <LinkLogin className="bt bt-linha" tipo="parceiro">Quero ser parceiro</LinkLogin>
      </div>
    </div>
  );
}

export default function Topo() {
  const [aberta, setAberta] = useState(false);
  const botao = useRef<HTMLButtonElement>(null);
  const fechar = useCallback(() => { setAberta(false); botao.current?.focus({ preventScroll: true }); }, []);
  return (
    <>
      <header className="topo fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-4 py-3 px-lado bg-[linear-gradient(180deg,rgba(7,9,10,.75),rgba(7,9,10,0))]">
        <a className="marca flex min-h-11 items-center gap-3 no-underline" href="#topo" aria-label="NUY Health, voltar ao início">
          <img className="h-[30px] w-auto" src="img/logo-header.webp" alt="NUY Health" width="160" height="66" />
          <span className="max-w-[8.5rem] border-l border-l-[rgba(255,255,255,.22)] pl-3 text-[.72rem] leading-[1.2] font-semibold tracking-[.02em] text-nevoa sm:max-w-none sm:whitespace-nowrap sm:text-[.8rem] lg:max-xl:hidden">Conexões para viver melhor</span>
        </a>
        <div className="flex items-center gap-5">
          <nav aria-label="Principal">
            <ul className="m-0 hidden list-none gap-5 p-0 text-[.875rem] font-semibold lg:flex">
              {nav.map(([href, rotulo]) => (
                <li key={href}><a className="inline-block py-3 text-nevoa no-underline transition-[color] duration-200 ease-entra hover:text-branco" href={href}>{rotulo}</a></li>
              ))}
            </ul>
          </nav>
          <LinkLogin className="bt bt-linha hidden min-h-11 px-5 text-[.875rem] lg:inline-flex">Quero praticar</LinkLogin>
          <button ref={botao} type="button" className="bt bt-linha min-h-11 px-4 text-[.85rem] lg:hidden" aria-expanded={aberta} aria-controls="menu-folha" onClick={() => setAberta(true)}>Menu</button>
        </div>
      </header>
      <Folha aberta={aberta} fechar={fechar} />
    </>
  );
}
