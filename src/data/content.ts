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
export const PHOTO = "/photo.jpg";

// Your CV, one file per language (put the PDFs in /public). The "See my CV" button in the header
// is hidden while this is null
// Source HTML lives in /cv; re-render the PDFs after editing it (see .claude/HANDOFF.md)
export const CV_URL: Localized | null = { en: "/cv/manuel-teixeira-cv-en.pdf", pt: "/cv/manuel-teixeira-cv-pt.pdf" };

// The contact section shows the current time here, so people know when you're awake
export const TIME_ZONE = "Europe/Lisbon";

// Shown above the name in the hero and in the About facts; set to null to hide it
export const AVAILABILITY: Localized | null = {
  // U+2011 non-breaking hyphens keep "full-stack" on one line
  en: "Open to a full‑stack curricular internship from Feb 2027 (Python · React)",
  pt: "Disponível para estágio curricular full‑stack a partir de fev. 2027 (Python · React)",
};

// The home page's own copy. The project cards link to projects below by title.
export const home = {
  headline: {
    en: "I used to repair computers. Now I build the software that runs on them.",
    pt: "Reparava computadores. Agora faço o software que corre neles.",
  },
  lead: {
    en: "Full-stack developer in Porto. Python, React, TypeScript, Node.js and SQL.",
    pt: "Programador full-stack no Porto. Python, React, TypeScript, Node.js e SQL.",
  },
  availability: {
    en: "Available for a curricular internship from February 2027",
    pt: "Disponível para estágio curricular a partir de fevereiro de 2027",
  },
  modo: {
    title: "Modo",
    meta: { en: "Team of three, 2025/26", pt: "Equipa de três, 2025/26" },
    text: {
      en: "A sustainable habit tracker. I wrote the first database models, the password-reset flow and most of the state stores behind the Vue views.",
      pt: "Um gestor de hábitos sustentáveis. Escrevi os primeiros modelos da base de dados, a recuperação da palavra-passe e a maior parte das stores que alimentam as vistas Vue.",
    },
    tech: "Vue 3, Pinia, Node.js, Express, Sequelize, MySQL",
    layers: [
      { name: "Vue 3", note: { en: "Front-end, Pinia stores", pt: "Front-end, stores Pinia" } },
      { name: "Express", note: { en: "REST API", pt: "API REST" } },
      { name: "Sequelize", note: { en: "Models", pt: "Modelos" } },
      { name: "MySQL", note: { en: "Database", pt: "Base de dados" } },
    ],
  },
  panel: {
    title: "PAP: Information Panel",
    name: { en: "Information Panel", pt: "Painel Informativo" },
    meta: { en: "Solo, final school project, 2023/24", pt: "Individual, projeto final de curso, 2023/24" },
    text: {
      en: "An information display with its own back-office for slides, users and permission levels, hosted on a Raspberry Pi.",
      pt: "Um painel informativo com backoffice próprio para gerir slides, utilizadores e níveis de permissão, alojado num Raspberry Pi.",
    },
    tech: "PHP, MySQL, Apache, Raspberry Pi",
    grade: "18/20",
  },
  gameon: {
    title: "GameON!",
    meta: { en: "Team of three", pt: "Equipa de três" },
    text: {
      en: "A desktop game library inspired by Steam. I built the accounts, permissions, management screens, comments and notifications.",
      pt: "Uma biblioteca de jogos para desktop inspirada na Steam. Fiz as contas, as permissões, os ecrãs de gestão, os comentários e as notificações.",
    },
    tech: "Python, customtkinter, Pillow",
    built: [
      { en: "Sign-up and login", pt: "Registo e login" },
      { en: "Role-based permissions", pt: "Permissões por nível" },
      { en: "User and game management", pt: "Gestão de utilizadores e jogos" },
      { en: "Comments and notifications", pt: "Comentários e notificações" },
    ],
  },
  about: {
    lead: {
      en: "I'm in my third year of Web Technologies and Development at FMAD and expect to finish in 2027.",
      pt: "Estou no 3.º ano de Tecnologias e Desenvolvimento Web na FMAD e conto acabar em 2027.",
    },
    text: {
      en: "I started in IT with a three-year vocational course and an internship repairing hardware and software. It taught me to work through problems methodically. My strength is the back-end: data models and authentication.",
      pt: "Comecei na informática com um curso profissional de três anos e um estágio a reparar hardware e software, que me ensinou a resolver problemas com método. O meu ponto forte é o back-end: modelos de dados e autenticação.",
    },
    languages: { en: "Portuguese (native), English (B1)", pt: "Português (nativo), inglês (B1)" },
  },
} satisfies Record<string, unknown>;

// The About page
export const about = {
  lead: {
    en: "I'm in my third year of Web Technologies and Development at FMAD (UTP) and expect to finish in 2027.",
    pt: "Estou no 3.º ano de Tecnologias e Desenvolvimento Web na FMAD (UTP) e conto acabar em 2027.",
  },
  text: [
    {
      en: "I started in IT with a three-year vocational course and an internship diagnosing and repairing hardware and software, where I learned to work through problems methodically. I learn best by building: most of my projects started as something I wanted to exist.",
      pt: "Comecei na informática com um curso profissional de três anos e um estágio a diagnosticar e reparar hardware e software, onde aprendi a resolver problemas com método. Aprendo melhor a fazer: a maioria dos meus projetos começou por ser uma coisa que eu queria que existisse.",
    },
    {
      en: "My strength is the back-end. For Modo I modelled data with Sequelize and MySQL and built the password reset with JWT tokens and bcrypt; for my final school project I built permission levels in PHP. On the front-end I work with React and TypeScript (this site), Vue and Pinia. I also write Python.",
      pt: "O meu ponto forte é o back-end. No Modo modelei dados com Sequelize e MySQL e fiz a recuperação da palavra-passe com tokens JWT e bcrypt; no projeto final do curso profissional fiz os níveis de permissão em PHP. No front-end trabalho com React e TypeScript (este site), Vue e Pinia. Também programo em Python.",
    },
  ],
  facts: [
    {
      label: { en: "Availability", pt: "Disponibilidade" },
      value: { en: "Curricular internship from February 2027", pt: "Estágio curricular a partir de fevereiro de 2027" },
    },
    { label: { en: "Location", pt: "Localização" }, value: { en: "Porto, Portugal", pt: "Porto, Portugal" } },
    { label: { en: "Languages", pt: "Idiomas" }, value: home.about.languages },
  ],
};

// The Contact page
export const contact = {
  lead: {
    en: "I'm looking for a full-stack curricular internship from February 2027. If you have one open, write to me and I'll reply as soon as I can.",
    pt: "Procuro um estágio curricular full-stack a partir de fevereiro de 2027. Se tiver uma vaga, escreva-me e respondo assim que puder.",
  },
};

export interface SkillGroup {
  title: Text;
  /** Not shown; kept as a stable id for the group */
  icon: string;
  /** Names come from src/data/logos.ts, so a typo is a type error */
  items: Tech[];
  /** Projects where these skills show up */
  usedIn?: Text[];
  /** Shown first and highlighted: what you most want to be hired for */
  main?: boolean;
  learning?: boolean;
}

// Only what the projects below actually use: each group says where.
export const skills: SkillGroup[] = [
  {
    title: { en: "Back-end and data", pt: "Back-end e dados" },
    icon: "fa-solid fa-server",
    items: ["Python", "Node.js", "Express", "PHP", "Sequelize", "MySQL"],
    usedIn: ["Modo", { en: "Information Panel", pt: "Painel Informativo" }, "GameON!"],
    main: true,
  },
  {
    title: "Front-end",
    icon: "fa-solid fa-layer-group",
    items: ["React", "TypeScript", "Vue 3", "Pinia", "Chart.js", "Bootstrap"],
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

// The hero's "Main stack" row and the "stack" field of the API card: what you most want to be hired for
export const HERO_STACK: Tech[] = ["Python", "React", "TypeScript", "Node.js", "Express", "MySQL"];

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
      en: "Part-time while I do my degree. I serve customers and manage stock, in a team with daily deadlines.",
      pt: "Trabalho a tempo parcial enquanto faço a licenciatura. Atendo clientes e trato do stock, numa equipa com prazos diários.",
    },
  },
  {
    start: 2024,
    title: { en: "BSc in Web Technologies and Development", pt: "Licenciatura em Tecnologias e Desenvolvimento Web" },
    org: { en: "FMAD (formerly ESMAD), UTP", pt: "FMAD (antiga ESMAD), UTP" },
    kind: "education",
    description: {
      en: "Expected 2027. Full-stack web development: REST APIs, relational and NoSQL databases, front-end frameworks and team projects.",
      pt: "Conclusão prevista em 2027. Desenvolvimento web full-stack: APIs REST, bases de dados relacionais e NoSQL, frameworks de front-end e projetos em equipa.",
    },
  },
  {
    start: 2023,
    end: 2024,
    title: { en: "IT Technician Intern", pt: "Técnico de Informática (estágio)" },
    org: "Teklit",
    kind: "work",
    description: {
      en: "I diagnosed and repaired hardware and software on computers, phones, tablets, TVs and consoles. I advised customers on equipment and services, logged the repairs and told them how each one was going.",
      pt: "Diagnosticava e reparava hardware e software em computadores, telemóveis, tablets, televisões e consolas. Aconselhava os clientes sobre equipamentos e serviços, registava as reparações e dizia-lhes em que ponto estavam.",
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
  /** What you built yourself, in one paragraph */
  role?: Text;
  /** The same as a list; shown instead of `role` */
  parts?: { title: Text; text: Text }[];
  /** What each technology does here, by tech name (names from `tech`) */
  techRoles?: Record<string, Text>;
  /** The pieces of the system in order, from the user down; `main` marks the centrepiece */
  architecture?: { name: string; note?: Text; main?: boolean }[];
  /** A line under the architecture strip */
  architectureNote?: Text;
  highlights?: { title: Text; text: Text }[];
  /** Image files in /public, e.g. "/projects/modo-1.png" */
  screenshots?: string[];
  /** Show the live site in an embedded frame (only for sites that allow being embedded) */
  preview?: boolean;
  /** Challenges, trade-offs, what you'd do differently */
  learned?: { title: Text; text: Text }[];
}

export interface Project {
  /** Also makes the page address: "Campus Compass" is at /work/campus-compass */
  title: string;
  /** Shown instead of the title, e.g. when the name is translated */
  name?: Text;
  description: Text;
  /** Font Awesome icon, used when there's no logo */
  icon: string;
  /** The project's own logo, from /public (e.g. "/projects/modo.png") */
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
    repo: "Miguyy/PII-Modo",
    title: "Modo",
    description: {
      en: "A sustainable habit tracker. I wrote the first Sequelize models for users, habits, tasks and logs (MySQL), the password reset (JWT, bcrypt, WebSockets) and most of the Pinia stores that connect the Vue views to the REST API. Team of three.",
      pt: "Um gestor de hábitos sustentáveis. Escrevi os primeiros modelos Sequelize para utilizadores, hábitos, tarefas e registos (MySQL), a recuperação da palavra-passe (JWT, bcrypt, WebSockets) e a maior parte das stores Pinia que ligam as vistas Vue à API REST. Equipa de três.",
    },
    icon: "fa-solid fa-seedling",
    logo: "/projects/modo.png",
    tech: ["Node.js", "Express", "Sequelize", "MySQL", "JWT", "Vue 3", "Pinia"],
    category: "fullstack",
    featured: true,
    year: "2025/26",
    details: {
      subtitle: {
        en: "A sustainable habit tracker, built by a team of three.",
        pt: "Um gestor de hábitos sustentáveis, feito por uma equipa de três.",
      },
      team: { en: "Group of three", pt: "Grupo de três" },
      problem: {
        en: "People who want to live more sustainably rarely keep new habits: there's no easy way to log them or see progress over time.",
        pt: "Quem quer viver de forma mais sustentável raramente mantém hábitos novos: não há uma forma simples de os registar nem de ver a evolução ao longo do tempo.",
      },
      parts: [
        {
          title: { en: "Database models", pt: "Modelos da base de dados" },
          text: {
            en: "The first Sequelize models for users, habits, tasks and logs, on MySQL.",
            pt: "Os primeiros modelos Sequelize para utilizadores, hábitos, tarefas e registos, em MySQL.",
          },
        },
        {
          title: { en: "Password reset", pt: "Recuperação da palavra-passe" },
          text: {
            en: "The flow over WebSockets, with expiring JWT tokens, bcrypt hashing and reset emails.",
            pt: "O fluxo por WebSockets, com tokens JWT com validade, hash bcrypt e emails de recuperação.",
          },
        },
        {
          title: { en: "State stores", pt: "Stores de estado" },
          text: {
            en: "Most of the Pinia user and habit stores that connect the Vue views to the REST API.",
            pt: "A maior parte das stores Pinia de utilizadores e hábitos que ligam as vistas Vue à API REST.",
          },
        },
      ],
      techRoles: {
        "Node.js": { en: "Runtime for the REST API", pt: "Ambiente de execução da API REST" },
        Express: { en: "REST routes and server logic", pt: "Rotas REST e lógica de servidor" },
        Sequelize: { en: "Models over the MySQL schema", pt: "Modelos sobre o esquema MySQL" },
        MySQL: { en: "Relational database", pt: "Base de dados relacional" },
        JWT: { en: "Expiring tokens for the password-reset flow", pt: "Tokens com validade para a recuperação de palavra-passe" },
        "Vue 3": { en: "Front-end with charts and avatar decorations", pt: "Front-end com gráficos e decorações de avatar" },
        Pinia: { en: "State stores for users and habits", pt: "Stores de estado para utilizadores e hábitos" },
      },
      architecture: [
        {
          name: "Vue 3",
          note: {
            en: "Front-end with charts and avatar decorations; Pinia holds the state",
            pt: "Front-end com gráficos e decorações de avatar; o estado fica no Pinia",
          },
        },
        { name: "Express + Node.js", note: { en: "REST routes and server logic", pt: "Rotas REST e lógica de servidor" } },
        { name: "Sequelize", note: { en: "Models over the MySQL schema", pt: "Modelos sobre o esquema MySQL" } },
        { name: "MySQL", note: { en: "Relational database", pt: "Base de dados relacional" } },
      ],
      highlights: [
        { title: { en: "Charts", pt: "Gráficos" }, text: { en: "Habit progress appears in charts on the Vue front-end.", pt: "O progresso dos hábitos aparece em gráficos no front-end em Vue." } },
        { title: { en: "Avatar decorations", pt: "Decorações de avatar" }, text: { en: "Users customise their avatar with decorations.", pt: "Os utilizadores personalizam o avatar com decorações." } },
        { title: { en: "Password reset", pt: "Recuperação de palavra-passe" }, text: { en: "Expiring JWT reset tokens sent by email over WebSockets, with bcrypt-hashed passwords.", pt: "Tokens JWT de recuperação com validade, enviados por email através de WebSockets, com palavras-passe guardadas com hash bcrypt." } },
      ],
      learned: [
        {
          title: { en: "Securing a flow end to end", pt: "Proteger um fluxo de ponta a ponta" },
          text: {
            en: "Reset tokens have to expire and work only for a reset, and passwords are stored as bcrypt hashes. When I went back over the code, I found two things to fix before shipping it: the reply still differs when an account exists, and the token goes back to the client, for testing.",
            pt: "Os tokens de recuperação têm de expirar e só podem servir para isso, e as palavras-passe guardam-se com hash bcrypt. Quando voltei ao código, encontrei duas coisas a corrigir antes de o pôr em produção: a resposta ainda muda quando a conta existe, e o token volta para o cliente, para testes.",
          },
        },
        {
          title: { en: "Connecting the front-end to real data", pt: "Ligar o front-end a dados reais" },
          text: {
            en: "Fetching data from the API meant handling loading and error states and adapting the responses to the charts. Next time I would agree the API contract with the team before we started on either side.",
            pt: "Ir buscar dados à API obrigou-me a tratar os estados de carregamento e de erro e a adaptar as respostas aos gráficos. Da próxima vez, combinava o contrato da API com a equipa antes de começarmos qualquer um dos lados.",
          },
        },
      ],
    },
  },
  {
    title: "PAP: Information Panel",
    name: { en: "Information Panel", pt: "Painel Informativo" },
    description: {
      en: "The final project of my vocational course, built solo and graded 18/20. It is an information panel with a back-office to manage the slides, the top bar and the users, who have permission levels and hashed passwords. I hosted it on a Raspberry Pi with Apache2.",
      pt: "O projeto final do meu curso profissional, que fiz sozinho e teve 18 valores. É um painel informativo com backoffice para gerir os slides, a barra superior e os utilizadores, que têm níveis de permissão e palavras-passe guardadas com hash. Alojei-o num Raspberry Pi com Apache2.",
    },
    icon: "fa-solid fa-display",
    tech: ["PHP", "MySQL", "Bootstrap", "jQuery", "Raspberry Pi", "Apache"],
    category: "fullstack",
    year: "2023/24",
    details: {
      subtitle: { en: "A self-hosted information panel with a back-office.", pt: "Um painel informativo alojado localmente, com backoffice." },
      team: { en: "Solo, final course project (18/20)", pt: "Individual, projeto final de curso (18/20)" },
      role: {
        en: "Everything: the MySQL schema, the PHP back-office, user management with permission levels, login with hashed passwords, and hosting it on a Raspberry Pi with Apache2.",
        pt: "Tudo: o esquema MySQL, o backoffice em PHP, a gestão de utilizadores com níveis de permissão, o login com palavras-passe guardadas com hash e o alojamento num Raspberry Pi com Apache2.",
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
    logo: "/projects/gameon.png",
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
      en: "This site, in English and Portuguese, built with React and TypeScript. It fetches my public repositories from the GitHub API, caches them, adds the descriptions I wrote by hand and gives each project its own page.",
      pt: "Este site, em português e inglês, feito com React e TypeScript. Vai buscar os meus repositórios públicos à API do GitHub, guarda-os em cache, junta-lhes as descrições que escrevi à mão e dá a cada projeto a sua página.",
    },
    icon: "fa-solid fa-user",
    tech: ["React", "TypeScript", "Vite", "GitHub API"],
    category: "web",
    featured: true,
    year: "2025/26",
    details: {
      subtitle: { en: "React and TypeScript, with data from GitHub.", pt: "React e TypeScript, com dados do GitHub." },
      team: { en: "Solo", pt: "Individual" },
      role: {
        en: "Everything: the component structure, the typed content model, the EN/PT translations, the GitHub API integration with caching and rate-limit handling, and the routing that gives every page its own address.",
        pt: "Tudo: a estrutura de componentes, o modelo de conteúdo tipado, as traduções EN/PT, a integração com a API do GitHub, com cache e tratamento do limite de pedidos, e o routing que dá um endereço a cada página.",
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
    logo: "/projects/binblast.png",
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
    logo: "/projects/campus-compass.png",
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
  // My stale fork of Modo (full name, so the team repo Miguyy/PII-Modo still feeds the Modo card)
  "Manutex78/PII-Modo",
  // Profile README and a domain test, not projects
  "Manutex78",
  "manuel.github.io",
];
