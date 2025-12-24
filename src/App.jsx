import "./App.css";
import Avatar from "./components/devprofile/Avatar";
import avatar2 from "./assets/avatars/avatar2.png";
import Intro from "./components/devprofile/Intro";
import SkillList from "./components/devprofile/SkillList";
function App() {
  // const developerData = [
  //   {
  //     image: avatar2,
  //     name: "John Doe",
  //     intro:
  //       "As a full-stack developer with over five years of experience in building scalable web applications, I am proficient in a range of technologies including JavaScript, Python, and Ruby. I am particularly adept at integrating front-end and back-end development to create high-quality projects on time and within budget. I am eager to apply my skills and passion for innovation to the Full Stack Web Developer position at your organization.",
  //   },
  //   {
  //     name: "Jane Smith",
  //     intro:
  //       "I am a passionate front-end developer with a strong background in UI/UX design. With over three years of experience, I specialize in creating responsive and user-friendly web applications using React, HTML5, CSS3, and JavaScript. I am excited about the opportunity to contribute my skills and creativity to your dynamic team.",
  //   },
  //   {
  //     name: "Alice Johnson",
  //     intro:
  //       "As a dedicated back-end developer, I have over four years of experience in building robust server-side applications using Node.js, Express, and MongoDB. I am skilled in API development, database management, and cloud services. I am enthusiastic about leveraging my expertise to help your organization achieve its technical goals.",
  //   },
  //   {
  //     name: "Bob Brown",
  //     intro:
  //       "With a strong foundation in full-stack development, I bring over six years of experience in creating end-to-end web solutions. My expertise includes working with technologies such as Angular, Django, and PostgreSQL. I am passionate about continuous learning and am eager to contribute to innovative projects within your esteemed company.",
  //   }
  // ]

  const skills= [{
    "skill":"javascript", "bgcolor":"#f0db4f", "level": "advanced"}, 
    {"skill":"react", "bgcolor":"#61dafb", "level": "advanced"},
    {"skill":"node.js", "bgcolor":"#68a063", "level": "intermediate"}, 
    {"skill":"css", "bgcolor":"#264de4", "level": "advanced"},
    { "skill": ".Net", "bgcolor":"#512bd4", "level": "beginner"
  }]
  return (
    <>
      <div className="dev-profile">
        <Avatar image={avatar2} altText="User Avatar" />
        <div>
          <Intro name="John Doe"
           intro="As a full-stack developer with over five years of experience in building scalable web applications, I am proficient in a range of technologies including JavaScript, Python, and Ruby. I am particularly adept at integrating front-end and back-end development to create high-quality projects on time and within budget. I am eager to apply my skills and passion for innovation to the Full Stack Web Developer position at your organization" />
          <SkillList skills={skills} />
        </div>
      </div>
    </>
  );
}

export default App;
