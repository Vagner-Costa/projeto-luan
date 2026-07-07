# Cliente App Vue

Versao Vue/Vite do app original `Cliente_App_3_3_audio_acompanha.html`.

## Rodar em desenvolvimento

```powershell
pnpm install
pnpm run dev
```

## Build e servidor local

```powershell
pnpm run build
pnpm run serve
```

O servidor estatico usa a pasta `dist` e abre em `http://localhost:4173`.

## Observacao de audio/iPhone

A logica de audio que acompanha os produtos foi preservada. Foi adicionada uma camada pequena de compatibilidade para Safari/iOS:

- carrega/prepara vozes do `speechSynthesis`;
- usa `playsinline` ja existente nos videos;
- mostra aviso quando leitura de audio ou comandos por voz nao forem suportados pelo aparelho/navegador.
