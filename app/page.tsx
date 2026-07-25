const projects = [
  {
    number: "01",
    title: "慢慢来工作室",
    type: "品牌策略 · 2025",
    accent: "sun",
    description: "把一家独立咖啡馆的日常，变成一套令人愿意靠近的语言。",
  },
  {
    number: "02",
    title: "风的形状",
    type: "展览视觉 · 2024",
    accent: "blue",
    description: "为一场关于城市漫游的展览，留下一张可被带走的地图。",
  },
  {
    number: "03",
    title: "有光图书",
    type: "编辑设计 · 2024",
    accent: "grid",
    description: "让书店的新书推荐，像一封每月准时抵达的好消息。",
  },
];

export default function Home() {
  return (
    <main>
      <nav className="nav" aria-label="主导航">
        <a className="wordmark" href="#top" aria-label="林遥首页">
          <span>LIN</span>
          <i />
          <span>YAO</span>
        </a>
        <div className="nav-links">
          <a href="#work">作品</a>
          <a href="#about">关于</a>
          <a href="#contact">联系</a>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">独立创意总监 · 上海 / 远程</p>
          <h1>
            让好想法
            <br />
            <em>变得有形。</em>
          </h1>
          <p className="intro">
            我是林遥，专注品牌、叙事与数字体验。
            <br />
            我喜欢把复杂的事，说得清楚又动人。
          </p>
          <a className="round-link" href="#work">
            <span>看看作品</span>
            <b aria-hidden="true">↓</b>
          </a>
        </div>
        <div className="hero-art" aria-label="抽象视觉图形">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="sun" />
          <div className="blue-dot" />
          <p className="art-caption">IDEAS<br />MADE<br />TANGIBLE</p>
        </div>
        <p className="scroll-note">SCROLL TO EXPLORE <span>↘</span></p>
      </section>

      <section className="statement" id="about">
        <p className="section-kicker">01 / 一点关于我</p>
        <div>
          <h2>
            不急着把答案
            <br />
            <span>塞进模板里。</span>
          </h2>
          <p>
            十年设计经验，让我相信每一个项目都值得从一个好问题开始。
            我与文化、生活方式和科技团队合作，从模糊的念头走到能被看见、使用与记住的作品。
          </p>
        </div>
        <ul className="skills" aria-label="专业领域">
          <li>品牌策略</li>
          <li>视觉系统</li>
          <li>创意指导</li>
          <li>数字体验</li>
        </ul>
      </section>

      <section className="work" id="work">
        <div className="work-heading">
          <p className="section-kicker">02 / 近期选择</p>
          <h2>做过的一些<br /><em>有趣的事。</em></h2>
        </div>
        <div className="project-list">
          {projects.map((project) => (
            <article className="project" key={project.number}>
              <div className={`project-art ${project.accent}`} aria-hidden="true">
                <span className="project-number">{project.number}</span>
                <div className="art-shape" />
              </div>
              <div className="project-info">
                <p>{project.type}</p>
                <h3>{project.title}</h3>
                <span>{project.description}</span>
              </div>
              <span className="project-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="availability" id="contact">
        <p className="section-kicker">03 / 现在的状态</p>
        <div className="availability-copy">
          <span className="status"><i /> 2026 夏季可合作</span>
          <h2>下一个故事，<br /><em>要一起写吗？</em></h2>
          <p>有个刚刚成形的念头？欢迎写信给我。</p>
          <a className="email-link" href="mailto:hello@linyao.studio">hello@linyao.studio <span>↗</span></a>
        </div>
        <div className="contact-art" aria-hidden="true"><span>HELLO</span><i /></div>
      </section>

      <footer>
        <span>© 2026 LIN YAO</span>
        <span>MADE WITH CURIOSITY</span>
        <a href="#top">回到顶部 ↑</a>
      </footer>
    </main>
  );
}
