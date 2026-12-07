// ---- Edit your content here ----
// Text that differs between languages is written as { en: "…", pt: "…" };
// names that stay the same (tech, projects) are plain strings.

import type { Localized, Text } from "../i18n/types";
import type { Tech } from "./logos";

export const NAME = "Manuel";
export const FULL_NAME = "Manuel Teixeira";
export const EMAIL = "manutex782006@gmail.com";

// Your GitHub username. When set, public repos are pulled in automatically
// and merged with the hand-written projects below.
export const GITHUB_USER = "Manutex78";

// Shown in the contact section; set to null to hide it
export const LINKEDIN_URL: string | null = "https://www.linkedin.com/in/manutex/";

// Instagram username (without the @); set to null to hide the button
export const INSTAGRAM_USER: string | null = null;

// WhatsApp number in international format, digits only (e.g. "351912345678"); set to null to hide the button
export const WHATSAPP_NUMBER: string | null = null;

// Your picture for the About section: put the file in /public. Until it exists, no picture is shown
export const PHOTO = "photo.jpg";

// Your CV, one file per language (put the PDFs in /public). The "See my CV" button in the header
// is hidden while this is null
// Source HTML lives in /cv; re-render the PDFs after editing it (see .claude/HANDOFF.md)
export const CV_URL: Localized | null = { en: "cv/manuel-teixeira-cv-en.pdf", pt: "cv/manuel-teixeira-cv-pt.pdf" };

// The contact section shows the current time here, so people know when you're awake
export const TIME_ZONE = "Europe/Lisbon";

// Shown above the name in the hero and in the About facts; set to null to hide it
export const AVAILABILITY: Localized | null = {
  // U+2011 non-breaking hyphens keep "full-stack" on one line
  en: "Open to full‑stack internships & trainee roles (Python · React)",
  pt: "Disponível para estágios e traineeships full‑stack (Python · React)",
};

export interface SkillGroup {
  title: Text;
  /** Not shown; kept as a stable id for the group */
  icon: string;
  /** Names come from src/data/logos.ts, so a typo is a type error */
  items: Tech[];
  /** Projects (by title) where these skills show up */
  usedIn?: string[];
  /** Shown first and highlighted: what you most want to be hired for */
  main?: boolean;
  learning?: boolean;
}

// Only what the projects below actually use: each group says where.
export const skills: SkillGroup[] = [
  {
    title: { en: "Back-end & data", pt: "Back-end e dados" },
    icon: "fa-solid fa-server",
    items: ["Python", "Node.js", "Express", "Sequelize", "MySQL"],
    usedIn: ["Modo", "GameON!"],
    main: true,
  },
  {
    title: "Front-end",
    icon: "fa-solid fa-layer-group",
    items: ["React", "TypeScript", "Vue 3", "Chart.js", "Bootstrap"],
    usedIn: ["Portfolio", "Modo"],
  },
  {
    title: { en: "Languages", pt: "Linguagens" },
    icon: "fa-solid fa-code",
    items: ["Python", "JavaScript", "TypeScript", "HTML", "CSS"],
  },
  {
    title: { en: "Tools", pt: "Ferramentas" },
    icon: "fa-solid fa-screwdriver-wrench",
    items: ["Git", "GitHub", "VS Code", "Vite", "npm"],
  },
];

export interface Mission {
  start: number;
  /** Leave out while it's still going: shows "Now" and the node glows */
  end?: number;
  title: Localized;
  org: Text;
  kind: "education" | "work";
  description: Localized;
}

// The "Mission log" timeline, newest first
export const missions: Mission[] = [
  {
    start: 2025,
    title: { en: "Store Operator (part-time)", pt: "Operador de Loja (part-time)" },
    org: "Pingo Doce",
    kind: "work",
    description: {
      en: "Part-time job alongside my degree: customer service and stock management in a team working to daily deadlines.",
      pt: "Trabalho a tempo parcial em paralelo com a licenciatura: atendimento ao cliente e gestão de stock, numa equipa com prazos diários.",
    },
  },
  {
    start: 2024,
    title: { en: "BSc in Web Technologies and Development", pt: "Licenciatura em Tecnologias e Desenvolvimento Web" },
    org: { en: "FMAD (formerly ESMAD) · UTP", pt: "FMAD (antiga ESMAD) · UTP" },
    kind: "education",
    description: {
      en: "Expected 2027. Full-stack web development: REST APIs, relational and NoSQL databases, front-end frameworks and team projects.",
      pt: "Conclusão prevista em 2027. Desenvolvimento web full-stack: APIs REST, bases de dados relacionais e NoSQL, frameworks de front-end e projetos em equipa.",
    },
  },
  {
    start: 2023,
    end: 2024,
    title: { en: "Professional Internship", pt: "Estágio Profissional" },
    org: "Teklit",
    kind: "work",
    description: {
      en: "Diagnosed and repaired hardware and software on computers, phones, tablets, TVs and consoles; advised customers on equipment and services; logged repairs and kept customers updated on their status.",
      pt: "Diagnóstico e reparação de hardware e software em computadores, telemóveis, tablets, televisões e consolas; aconselhamento a clientes na venda de equipamentos e serviços; registo de reparações e acompanhamento do seu estado junto dos clientes.",
    },
  },
  {
    start: 2021,
    end: 2024,
    title: { en: "IT Management Technician", pt: "Técnico de Informática de Gestão" },
    org: "Escola Profissional de Campanhã",
    kind: "education",
    description: {
      en: "Three-year vocational course in IT for business management.",
      pt: "Curso profissional de três anos em informática de gestão.",
    },
  },
];

export type Category = "fullstack" | "web" | "games" | "desktop" | "mobile" | "python";
export type Badge = "Fork" | "Archived";

// Extra detail for a project's own page. Every field is optional: a section of the page
// only shows when its field is filled in, so nothing is ever shown as an empty placeholder.
export interface ProjectDetails {
  /** One line under the title */
  subtitle?: Text;
  /** Who built it, e.g. "Group of three" */
  team?: Text;
  /** Which problem it solves and for whom */
  problem?: Text;
  /** What you built yourself */
  role?: Text;
  /** What each technology does here, by tech name (names from `tech`) */
  techRoles?: Record<string, Text>;
  /** The pieces of the system in order, left to right; `main` marks the centrepiece */
  architecture?: { name: string; note?: string; main?: boolean }[];
  /** A line under the architecture strip */
  architectureNote?: Text;
  highlights?: { title: Text; text: Text }[];
  /** Image files in /public, e.g. "projects/modo-1.png" */
  screenshots?: string[];
  /** Show the live site in an embedded frame (only for sites that allow being embedded) */
  preview?: boolean;
  /** Challenges, trade-offs, what you'd do differently */
  learned?: { title: Text; text: Text }[];
}

export interface Project {
  title: string;
  description: Text;
  /** Font Awesome icon, used when there's no logo */
  icon: string;
  /** The project's own logo, from /public (e.g. "projects/modo.png") */
  logo?: string;
  tech: string[];
  /** One of: fullstack, web, games, desktop, mobile, python */
  category: Category;
  /** Repository on GitHub: a bare name for one of yours, or "owner/name" for one in an
   *  organization or a teammate's account. Live links, stars and dates come from it. */
  repo?: string;
  github?: string;
  demo?: string;
  language?: string;
  stars?: number;
  updatedAt?: string;
  badges?: Badge[];
  /** Pinned to the top */
  featured?: boolean;
  /** Academic year it was built in, e.g. "2025/26"; shown as a tag */
  year?: string;
  /** Content for the project's own page */
  details?: ProjectDetails;
}

// Curated details for repos you want to present in a specific way: the real
// project name instead of the repo name, its logo and a proper description.
// Repos without an entry here still show up automatically.
export const curatedProjects: Project[] = [
  {
    repo: "PII-Modo",
    title: "Modo",
    description: {
      en: "A sustainable habit tracker. I designed the MySQL schema and Sequelize models, built the Express REST API, and connected the Vue front-end to it with charts of each user's progress. Team of three.",
      pt: "Um gestor de hábitos sustentáveis. Desenhei o esquema MySQL e os modelos Sequelize, desenvolvi a API REST em Express e liguei o front-end em Vue à API, com gráficos do progresso de cada utilizador. Equipa de três.",
    },
    icon: "fa-solid fa-seedling",
    logo: "projects/modo.png",
    tech: ["Node.js", "Express", "Sequelize", "MySQL", "Python", "Vue 3"],
    category: "fullstack",
    featured: true,
    year: "2025/26",
    details: {
      subtitle: { en: "A sustainable habit tracker with a full back-end.", pt: "Um gestor de hábitos sustentáveis com back-end completo." },
      team: { en: "Group of three", pt: "Grupo de três" },
      problem: {
        en: "People who want to live more sustainably rarely keep new habits: there's no easy way to log them or see progress over time.",
        pt: "Quem quer viver de forma mais sustentável raramente mantém hábitos novos: não há uma forma simples de os registar nem de ver a evolução ao longo do tempo.",
      },
      role: {
        en: "I designed the relational schema (users, habits, logs and their relations) and the Sequelize models, built the REST API routes in Express with input validation and error handling, and wired the Vue front-end to the API, including the progress charts.",
        pt: "Desenhei o esquema relacional (utilizadores, hábitos, registos e as suas relações) e os modelos Sequelize, desenvolvi as rotas da API REST em Express com validação de dados e tratamento de erros, e liguei o front-end em Vue à API, incluindo os gráficos de progresso.",
      },
      techRoles: {
        "Node.js": { en: "Runtime for the REST API", pt: "Ambiente de execução da API REST" },
        Express: { en: "REST routes and server logic", pt: "Rotas REST e lógica de servidor" },
        Sequelize: { en: "Models over the MySQL schema", pt: "Modelos sobre o esquema MySQL" },
        MySQL: { en: "Relational database", pt: "Base de dados relacional" },
        Python: { en: "Seed generator for realistic test data (written by a teammate)", pt: "Gerador de dados de teste realistas (feito por um colega)" },
        "Vue 3": { en: "Front-end with charts and avatar decorations", pt: "Front-end com gráficos e decorações de avatar" },
      },
      architecture: [
        { name: "Vue 3 front-end", note: "charts · avatars" },
        { name: "Express REST API", note: "Node.js", main: true },
        { name: "Sequelize models", note: "ORM" },
        { name: "MySQL", note: "schema" },
      ],
      architectureNote: {
        en: "+ Python generator → seeds the MySQL database with realistic data",
        pt: "+ Gerador em Python → preenche a base de dados MySQL com dados realistas",
      },
      highlights: [
        { title: { en: "Charts", pt: "Gráficos" }, text: { en: "Habit progress shown with charts in the Vue front-end.", pt: "O progresso dos hábitos é mostrado com gráficos no front-end em Vue." } },
        { title: { en: "Avatar decorations", pt: "Decorações de avatar" }, text: { en: "Users customise their avatar with decorations.", pt: "Os utilizadores personalizam o avatar com decorações." } },
        { title: { en: "Realistic seed data", pt: "Dados de teste realistas" }, text: { en: "A Python generator fills the database with realistic data.", pt: "Um gerador em Python preenche a base de dados com dados realistas." } },
      ],
      learned: [
        {
          title: { en: "Designing an API others depend on", pt: "Desenhar uma API de que outros dependem" },
          text: {
            en: "Clear routes, consistent status codes and validated input mattered as much as the logic: my teammates built on the API, so every vague error cost the team time.",
            pt: "Rotas claras, códigos de estado consistentes e dados validados contaram tanto como a lógica: os meus colegas trabalhavam sobre a API, por isso cada erro vago custava tempo à equipa.",
          },
        },
        {
          title: { en: "Connecting the front-end to real data", pt: "Ligar o front-end a dados reais" },
          text: {
            en: "Fetching from the API meant handling loading and error states and shaping responses for the charts. Next time I'd agree the API contract with the team before building either side.",
            pt: "Ir buscar dados à API obrigou a tratar estados de carregamento e de erro e a adaptar as respostas aos gráficos. Da próxima vez, combinaria o contrato da API com a equipa antes de construir qualquer um dos lados.",
          },
        },
      ],
    },
  },
  {
    title: "PAP – Information Panel",
    description: {
      en: "My final vocational project, built solo and graded 18/20: a dynamic information panel with a back-office to manage slides, the top bar and users with permission levels, login with hashed passwords, self-hosted on a Raspberry Pi with Apache2.",
      pt: "O meu projeto final do curso profissional, feito individualmente e avaliado com 18/20: um painel informativo dinâmico com backoffice para gerir slides, a barra superior e utilizadores com níveis de permissão, login com palavras-passe cifradas (hash), alojado num Raspberry Pi com Apache2.",
    },
    icon: "fa-solid fa-display",
    tech: ["PHP", "MySQL", "Bootstrap", "jQuery", "Raspberry Pi", "Apache"],
    category: "fullstack",
    year: "2023/24",
    details: {
      subtitle: { en: "A self-hosted information panel with a back-office.", pt: "Um painel informativo alojado localmente, com backoffice." },
      team: { en: "Solo · final course project (18/20)", pt: "Individual · projeto final de curso (18/20)" },
      role: {
        en: "Everything: the MySQL schema, the PHP back-office, user management with permission levels, login with hashed passwords, and hosting it on a Raspberry Pi with Apache2.",
        pt: "Tudo: o esquema MySQL, o backoffice em PHP, a gestão de utilizadores com níveis de permissão, o login com palavras-passe cifradas (hash) e o alojamento num Raspberry Pi com Apache2.",
      },
    },
  },
  {
    repo: "GrupoMML/ProjetoAED",
    title: "GameON!",
    description: {
      en: "A desktop game library manager inspired by Steam and Epic Games, with sign-up and login, role-based permissions, user and game management, comments and notifications stored in files. Built with Miguel Machado and Linda Glahy.",
      pt: "Um gestor de bibliotecas de jogos para desktop, inspirado na Steam e na Epic Games, com registo e login, permissões por nível de utilizador, gestão de utilizadores e jogos, comentários e notificações guardados em ficheiros. Desenvolvido com Miguel Machado e Linda Glahy.",
    },
    icon: "fa-solid fa-gamepad",
    logo: "projects/gameon.png",
    tech: ["Python", "customtkinter", "Pillow"],
    category: "desktop",
    details: {
      subtitle: { en: "A desktop game library manager in Python.", pt: "Um gestor de bibliotecas de jogos para desktop, em Python." },
      team: { en: "Group of three", pt: "Grupo de três" },
      role: {
        en: "I built sign-up and login with role-based permissions, the user and game management features, and the comments and notifications system, persisted in files.",
        pt: "Desenvolvi o registo e login com permissões por nível de utilizador, a gestão de utilizadores e de jogos, e o sistema de comentários e notificações, guardados em ficheiros.",
      },
    },
  },
  {
    repo: "portfolio",
    title: "Portfolio",
    description: {
      en: "This site. A bilingual (EN/PT) single-page app in React and TypeScript that pulls my public repositories from the GitHub API, merges them with hand-written project data, caches the result and gives each project its own page.",
      pt: "Este site. Uma aplicação de página única bilingue (EN/PT) em React e TypeScript que vai buscar os meus repositórios públicos à API do GitHub, junta-os aos dados escritos à mão, guarda o resultado em cache e dá a cada projeto a sua própria página.",
    },
    icon: "fa-solid fa-user",
    tech: ["React", "TypeScript", "Vite", "GitHub API"],
    category: "web",
    featured: true,
    year: "2025/26",
    details: {
      subtitle: { en: "React + TypeScript, typed content, live GitHub data.", pt: "React + TypeScript, conteúdo tipado, dados do GitHub em tempo real." },
      team: { en: "Solo", pt: "Individual" },
      role: {
        en: "Everything: the component structure, typed content model, EN/PT translations, GitHub API integration with caching and rate-limit handling, hash routing for project pages, and light/dark themes.",
        pt: "Tudo: a estrutura de componentes, o modelo de conteúdo tipado, as traduções EN/PT, a integração com a API do GitHub com cache e tratamento de limites de pedidos, o routing por hash para as páginas de projeto e os temas claro/escuro.",
      },
    },
  },
  {
    repo: "Miguyy/compg-BinBlast",
    title: "BinBlast",
    description: {
      en: "An educational game about recycling in which the player launches waste from a cannon into the correct bin: paper, glass, plastic or batteries. It can be controlled with the keyboard or with hand gestures tracked through the webcam. Built with Miguel Machado.",
      pt: "Um jogo educativo sobre reciclagem em que o jogador lança resíduos de um canhão para o ecoponto correto: papel, vidro, plástico ou pilhas. Pode ser controlado com o teclado ou com gestos das mãos detetados pela webcam. Desenvolvido com Miguel Machado.",
    },
    icon: "fa-solid fa-recycle",
    logo: "projects/binblast.png",
    tech: ["JavaScript", "Canvas", "ML5.js", "Bootstrap"],
    category: "games",
  },
  {
    repo: "GrupoMML/Campus-Compass",
    title: "Campus Compass",
    description: {
      en: "A website that helps students choose a Portuguese university, with universities browsable by region, a national ranking for comparison and a vocational test. Group project.",
      pt: "Um site que ajuda os estudantes a escolher uma universidade portuguesa, com universidades organizadas por região, um ranking nacional para comparação e um teste vocacional. Projeto de grupo.",
    },
    icon: "fa-solid fa-compass",
    logo: "projects/campus-compass.png",
    tech: ["HTML", "CSS", "JavaScript"],
    category: "web",
    year: "2024/25",
  },
  {
    repo: "snowman-cg",
    title: "3D Snowman",
    description: {
      en: "An interactive 3D scene built with Three.js. Pressing M makes the snowman melt into a puddle as his hat falls, and Space throws snowballs. It includes falling snow, moving clouds and dynamic shadows.",
      pt: "Uma cena 3D interativa desenvolvida com Three.js. A tecla M faz o boneco de neve derreter numa poça enquanto o chapéu cai, e a barra de espaço lança bolas de neve. Inclui neve a cair, nuvens em movimento e sombras dinâmicas.",
    },
    icon: "fa-solid fa-snowman",
    tech: ["Three.js", "JavaScript", "WebGL"],
    category: "games",
    year: "2025/26",
  },
];

// Repos left out of the Projects section: class exercises, forks of other
// people's projects, and earlier versions of a project listed above
export const hiddenRepos = [
  "AED-REPO",
  "comp-grafica",
  "Web-Technologies-Class",
  "flutter",
  "nosql-databases-labs",
  "pw1-Modo",
];
