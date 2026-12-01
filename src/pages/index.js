import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

// One card per mod or plugin. Add a new entry when a new project gets its docs.
const projects = [
  {
    name: 'Brita Essentials',
    to: '/brita-essentials',
    text: 'Nicknames, chat, menus from files, an economy, a shop, warps, homes, teleport requests and player warps for NeoForge servers.',
    tags: ['NeoForge', 'Minecraft 26.3', 'Minecraft 1.21.1', 'Server side'],
  },
  {
    name: 'Fallout Gunpack',
    to: '/fallout-gunpack',
    text: 'Fallout weapons, ammo and a scope for TaCZ, with attachments and damage settings, for every TaCZ version.',
    tags: ['Forge', 'NeoForge', 'Fabric', 'Minecraft 1.18.2 to 26.3'],
  },
];

function ProjectCard({project}) {
  return (
    <Link className="brita-card" to={project.to}>
      <Heading as="h2" className="brita-card__title">{project.name}</Heading>
      <p className="brita-card__text">{project.text}</p>
      <div className="brita-card__tags">
        {project.tags.map((tag) => (
          <span key={tag} className="brita-tag">{tag}</span>
        ))}
      </div>
      <span className="brita-card__link">Read the docs →</span>
    </Link>
  );
}

export default function Home() {
  return (
    <Layout
      title="Home"
      description="Guides for the Minecraft mods and plugins of Britakee Studios: commands, permissions and settings.">
      <header className="brita-hero">
        <div className="circuit" />
        <div className="container brita-hero__inner">
          <span className="brita-eyebrow">Britakee Studios</span>
          <Heading as="h1" className="brita-hero__title">
            Docs for every <span className="brita-grad">mod and plugin</span>
          </Heading>
          <p className="brita-hero__text">
            Commands, permissions, settings and examples, for server owners and players.
          </p>
          <div className="brita-hero__buttons">
            <Link className="button button--primary button--lg" to="/brita-essentials">
              Brita Essentials
            </Link>
            <Link className="button button--secondary button--lg" to="/fallout-gunpack">
              Fallout Gunpack
            </Link>
          </div>
        </div>
      </header>
      <main className="container brita-projects">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </main>
    </Layout>
  );
}
