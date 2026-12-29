# Portfólio de Salatiel Barros

Site pessoal com meus projetos, competências, trajetória e formas de contato.

**Site publicado:** <https://salatiel-dev.github.io/portfolio-2026/>

## Tecnologias

HTML, CSS e JavaScript puros, com módulos ES nativos. Não há framework, etapa de build nem dependências para instalar. A publicação é feita pelo GitHub Pages.

As fontes (Google Fonts) e algumas imagens de projetos são carregadas de outros endereços, por isso precisam de internet.

## Como rodar localmente

Abrir o `index.html` direto pelo arquivo não funciona: o navegador bloqueia módulos JavaScript carregados por `file://`. Use um servidor local.

1. Clone o repositório:

   ```bash
   git clone https://github.com/salatiel-dev/portfolio-2026.git
   ```

2. Abra a pasta no VS Code.
3. Instale a extensão **Live Server**.
4. Clique com o botão direito no `index.html` e escolha **Open with Live Server**.

Sem o VS Code, `python3 -m http.server` dentro da pasta também serve. O site abre em `http://localhost:8000`.

## Estrutura

```text
portfolio-2026/
├── index.html           # conteúdo da página
├── assets/
│   ├── certificates/    # imagens dos certificados
│   └── images/          # foto de perfil e imagem de compartilhamento
├── css/
│   ├── base/            # variáveis, reset e animações compartilhadas
│   ├── layout/          # menu, base das seções e rodapé
│   ├── components/      # botões, cursor, loader, rolagem e terminal
│   ├── sections/        # um arquivo por seção da página
│   └── responsive.css   # ajustes por tela e preferências do usuário
└── js/
    ├── main.js          # inicializa os módulos
    ├── config.js        # constantes
    ├── utils/           # funções auxiliares
    └── modules/         # um arquivo por comportamento
```

A ordem dos `<link>` no `index.html` importa: `base`, `layout`, `components`, `sections` e, por último, `responsive.css`.

## Acessibilidade

Quando o sistema pede movimento reduzido, o cursor personalizado e as partículas ficam desligados, e os contadores e o texto do terminal aparecem prontos.

## Padrões de código

| O quê | Padrão | Exemplo |
| --- | --- | --- |
| Arquivos e pastas | kebab-case | `mobile-nav.js` |
| Funções e variáveis | camelCase, função começa com verbo | `animateCounter` |
| Classes | PascalCase | `Particle` |
| Constantes | UPPER_SNAKE_CASE | `SCROLL_TOP_THRESHOLD` |
| Booleanos | prefixo `is`, `has` ou `can` | `isVisible` |

- Uma responsabilidade por arquivo e funções pequenas.
- Retorno antecipado em vez de `if` aninhado.
- Valores ajustáveis ficam em `js/config.js`.
- Comentários explicam o porquê.
- Sem `console.log` nem código sem uso nos commits.
