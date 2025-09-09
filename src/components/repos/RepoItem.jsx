import PropTypes from 'prop-types';
import { FaEye, FaInfo, FaLink, FaStar, FaUtensils } from 'react-icons/fa';
function RepoItem({ repo }) {
  const { id, name, description, html_url, forks, open_issues, watchers_count, stargazers_count } =
    repo;

  return (
    <div key={id} className="mb-2 rounded-md card bg-gray-100 hover:bg-gray-200">
      <div className="card-body">
        <h3 className="mb-2 text-xl font-semibold">
          <a href={html_url} target="_blank" rel="noreferrer">
            <FaLink className="inline mr-1" />
            {name}
          </a>
        </h3>
        {description && <p>{description}</p>}
        <div>
          <div className="mr-2 badge badge-info badge-lg">
            <FaEye className="inline mr-2" />
            {watchers_count}
          </div>
          <div className="mr-2 badge badge-success badge-lg">
            <FaStar className="inline mr-2" />
            {stargazers_count}
          </div>
          <div className="mr-2 badge badge-error badge-lg">
            <FaInfo className="inline mr-2" />
            {open_issues}
          </div>
          <div className="mr-2 badge badge-warning badge-lg">
            <FaUtensils className="inline mr-2" />
            {forks}
          </div>
        </div>
      </div>
    </div>
  );
}

RepoItem.propTypes = {
  repo: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    html_url: PropTypes.string.isRequired,
    description: PropTypes.string,
    stargazers_count: PropTypes.number.isRequired,
    watchers_count: PropTypes.number.isRequired,
    forks: PropTypes.number.isRequired,
    open_issues: PropTypes.number.isRequired,
  }).isRequired,
};

export default RepoItem;
