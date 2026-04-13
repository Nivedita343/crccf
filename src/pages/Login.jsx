

function Login() {
  return (
    <div className="form-container">
      <h2>LOGIN </h2>
      <p>WELCOME BACK ! Please Login to your account.</p>
      <br />
      <form>
      <input placeholder="Username" />
      <br />
      <input type="email" name="email" placeholder="Enter Email" required />
      <br />
      <input type="password" placeholder="Password" required />
      <br />
      </form>
      <button type="submit">Login</button>
      <br />
      <div className="extra-links">
        <b><span>Forgot Password?</span>
        <br />
        <span>Create Account</span>
        </b>
      </div>
    </div>
    
  )
}

export default Login