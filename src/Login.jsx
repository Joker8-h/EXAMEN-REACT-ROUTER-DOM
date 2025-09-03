import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  
  function enviar() {
    navigate('/home');
  }

  return (
    <div>
      <h1>Login</h1>
      <form>
        <label htmlFor="username">nombre</label>
        <input type="text" id="nombre" name="nombre" required />
        <br />
        <label htmlFor="password">contraseña</label>
        <input type="password" id="password" name="password" required />
        <br />

        <button type="submit" onClick={enviar}>Login</button>
      </form>
    </div>
  ); 
}

export default Login;