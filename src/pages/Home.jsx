import { Link } from "react-router-dom";

const Home = () => (
  <div className="page">
    <h1>SkillSync</h1>
    <p className="subtitle">
      Find your coding mate, exchange skills, and build projects together.
    </p>
    <div className="button-row">
      <Link to="/projects" className="button">
        Browse Projects
      </Link>
      <Link to="/exchanges" className="button button-outline">
        Browse Skill Exchanges
      </Link>
    </div>
  </div>
);

export default Home;

