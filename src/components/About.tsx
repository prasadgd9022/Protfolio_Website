export default function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <h2>About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm a Software Engineer at <strong>MAQ Software</strong> with a strong foundation in full-stack development 
              and a passion for solving complex problems. Currently pursuing my Bachelor's degree in Computer Science and 
              Engineering from the Indian Institute of Information Technology, Pune (CGPA: 7.56).
            </p>
            <p>
              With experience in LinkedIn projects as a Site Reliability Software Engineer, I specialize in building scalable 
              applications, managing distributed systems, and implementing efficient ETL pipelines. I've successfully migrated 
              multi-product MAAS URLs and developed automation tools that save teams significant time.
            </p>
            <p>
              I love tackling challenging algorithms - I've solved 800+ problems on LeetCode and GeeksforGeeks platforms. 
              My recent achievement includes earning the Microsoft DP-600 certification in implementing analytics solutions.
            </p>
          </div>

          <div className="skills-section">
            <h3>Technical Skills</h3>
            <div className="skills-grid">
              <div className="skill-category">
                <h4>Languages & Databases</h4>
                <ul>
                  <li>C++</li>
                  <li>C#</li>
                  <li>JavaScript</li>
                  <li>TypeScript</li>
                  <li>SQL</li>
                  <li>MongoDB</li>
                  <li>MySQL</li>
                </ul>
              </div>
              
              <div className="skill-category">
                <h4>Frontend & Backend</h4>
                <ul>
                  <li>React.js</li>
                  <li>Node.js</li>
                  <li>Express.js</li>
                  <li>HTML & CSS</li>
                  <li>ASP.NET Core</li>
                  <li>Azure</li>
                </ul>
              </div>

              <div className="skill-category">
                <h4>Data & Tools</h4>
                <ul>
                  <li>ETL & Spark</li>
                  <li>Hadoop & HDFS</li>
                  <li>Kafka</li>
                  <li>Airflow DAGs</li>
                  <li>Git & GitHub</li>
                  <li>Postman & SSMS</li>
                </ul>
              </div>

              <div className="skill-category">
                <h4>Expertise & Concepts</h4>
                <ul>
                  <li>Data Structures</li>
                  <li>Algorithms</li>
                  <li>DBMS</li>
                  <li>SDLC & Agile</li>
                  <li>Problem Solving</li>
                  <li>System Design</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="achievements">
            <h3>Achievements & Certifications</h3>
            <ul>
              <li>✅ <strong>800+ Problems Solved</strong> on LeetCode and GeeksforGeeks</li>
              <li>✅ <strong>Microsoft DP-600 Certification</strong> - Implementing Analytics Solutions</li>
              <li>✅ <strong>JEE 2021</strong> - Ranked in top 2.8% nationally</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
