import { useContext } from 'react';
import Spinner from '../layouts/Spinner';
import UserItems from './UserItems';
import GithubContext from '../../context/github/GithubContext';

function UserResults() {
  const { users, loading } = useContext(GithubContext);

  return (
    <div className="grid grid-cols-1 gap-8 xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2">
      {loading ? (
        <Spinner />
      ) : (
        users.map((user, index) => (
          <h3 key={index}>
            <UserItems user={user} />
          </h3>
        ))
      )}
    </div>
  );
}

export default UserResults;
