import { useContext, useState } from 'react'

//El contexto de usuario sale de aqui
import { UserContext } from '../../../context/UserContext'

function Home() {
  const { updateUsername } = useContext(UserContext); //username es lo que consume y se usa atraves de useContext
  const [newUsername, setNewUsername] = useState('');

  const handleInputChange = (e) => {
    setNewUsername(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    //actualiza el username almacenado en el contexto. Los nuevos datos son detectados y renderiza esa parte again.
    updateUsername(newUsername);
    setNewUsername('');
  };

  return (
    <div>
      <h2>Update Username</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" value={newUsername} onChange={handleInputChange} />
        <button type="submit">Update</button>
      </form>
    </div>
  );
}

export default Home;