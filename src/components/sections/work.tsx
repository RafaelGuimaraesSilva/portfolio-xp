import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { Tag } from "@/components/ui/tag";
import { SectionHeading } from "@/components/ui/section-heading";
import { PROJECTS } from "@/lib/content";

export function Work() {
  return (
    <section className="section" id="trabalho" aria-labelledby="work-title">
      <div className="container">
        <SectionHeading
          kicker="Trabalho selecionado"
          id="work-title"
          title="Seis sistemas, nenhum de vitrine."
          aside={
            <>
              <p>
                Nenhum projeto de vitrine: todos nasceram de um problema real,
                com restrição de produção. Os três primeiros têm arquitetura e
                resultado detalhados.
              </p>
              <p>
                Cinco são projetos internos. O sexto é público: este portfólio,
                que além de site é um servidor MCP somente leitura para agentes
                de IA.
              </p>
            </>
          }
        />

        <div className="work-list">
          {PROJECTS.map((project, index) => (
            <Link
              className="work-row reveal"
              key={project.slug}
              href={`/projetos/${project.slug}`}
            >
              <span className="work-row__index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span>
                <span className="work-row__title">{project.shortName}</span>
                <span className="work-row__summary">{project.summary}</span>
                <span className="work-row__highlight">
                  {project.highlight}
                </span>
              </span>

              <span className="work-row__meta">
                {project.stack.slice(0, 3).map((tool) => (
                  <Tag key={tool}>{tool}</Tag>
                ))}
              </span>

              <span className="work-row__arrow" aria-hidden="true">
                <ArrowUpRight size={18} />
              </span>

              {project.diagram ? (
                <span
                  className="work-flow"
                  role="img"
                  aria-label={`Fluxo resumido: ${project.diagram.nodes
                    .map((node) => `${node.label}, ${node.detail}`)
                    .join("; ")}`}
                >
                  <span className="work-flow__caption">
                    Fluxo resumido
                  </span>
                  <span className="work-flow__steps" aria-hidden="true">
                    {project.diagram.nodes.map((node, nodeIndex) => (
                      <span className="work-flow__step" key={node.label}>
                        <span className="work-flow__index">
                          {String(nodeIndex + 1).padStart(2, "0")}
                        </span>
                        <span>{node.label}</span>
                      </span>
                    ))}
                  </span>
                </span>
              ) : null}
            </Link>
          ))}
        </div>

        <a className="work-more" href="#contato">
          Falar sobre um projeto
          <ArrowRight size={13} />
        </a>
      </div>
    </section>
  );
}
