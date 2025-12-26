import './About.css';

// Skill icons - simple colored indicators
const skills = [
    { name: 'React', color: '#61DAFB' },
    { name: 'TypeScript', color: '#3178C6' },
    { name: 'JavaScript', color: '#F7DF1E' },
    { name: 'HTML5', color: '#E34F26' },
    { name: 'CSS3', color: '#1572B6' },
    { name: 'Git', color: '#F05032' },
    { name: 'DSA', color: '#00f5ff' },
    { name: 'Responsive Design', color: '#bf00ff' },
];

export default function About() {
    return (
        <section id="about" className="about section">
            <div className="container">
                <h2 className="section-title">
                    About <span className="text-gradient">Me</span>
                </h2>

                <div className="about__content">
                    {/* Story */}
                    <div className="about__story">
                        <h3 className="about__subtitle">My Journey</h3>
                        <p>
                            I'm a <strong>Computer Science graduate</strong> who took a detour
                            into non-tech roles, but the pull of code was too strong to resist.
                            Now I'm back where I belong – <span className="text-gradient">building
                                for the web</span>.
                        </p>
                        <p>
                            Currently, I'm on a focused journey to sharpen my <strong>Data
                                Structures & Algorithms</strong> skills while building real-world
                            frontend projects. I believe in learning by doing, which is why
                            you'll find various projects in my GitHub showcasing my growth.
                        </p>
                        <p>
                            I'm passionate about creating <strong>fast, accessible, and
                                visually stunning</strong> web experiences. When I'm not coding,
                            you'll find me exploring new tech, solving algorithm problems,
                            or planning my next project.
                        </p>
                    </div>

                    {/* Skills */}
                    <div className="about__skills-section">
                        <h3 className="about__subtitle">Tech Stack</h3>
                        <div className="about__skills">
                            {skills.map((skill) => (
                                <div
                                    key={skill.name}
                                    className="skill-item"
                                    style={{ '--skill-color': skill.color } as React.CSSProperties}
                                >
                                    <span className="skill-item__indicator" />
                                    <span className="skill-item__name">{skill.name}</span>
                                </div>
                            ))}
                        </div>

                        {/* What I'm Looking For */}
                        <div className="about__looking-for">
                            <h4>What I'm Looking For</h4>
                            <p>
                                I'm actively seeking <strong>frontend developer opportunities</strong> where
                                I can contribute to meaningful projects, learn from experienced developers,
                                and grow as an engineer. Open to both full-time roles and freelance work!
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
