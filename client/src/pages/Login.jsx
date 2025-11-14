import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const Login = () => {

   const[user, setUser]=useState({
    username:"",
    password:""
 });

 const navigate = useNavigate();

 const handleInput = (e) => {
    console.log(e);
    let name= e.target.name;
    let value= e.target.value;

    setUser({...user, [name]:value,

    });
    
 }

 const handleSubmit= async (e)=>{
    alert(user);
    e.preventDefault();
    console.log(user);
    try{
    const response= await fetch(`http://localhost:5000/api/auth/login`,{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify(user),
      

    });
    
    if(response.ok){
      setUser(
        {
         username:"",
         password:""
        }
      )
      navigate("/")
     
    }

    const data= await response.json();
    console.log(data);
  }
  catch(error){
    console.log("login",error);
  };
  
    
 }

 return(
  <>
      <section>
        <main>
          <div className="section-registration">
            <div className="container grid grid-two-cols">
              <div className="login-image">
                <img
                  src="/images/login.png"
                  alt="login"
                  width="500"
                  height="400"
                />
              </div>

              <div className="registration-form">
                <h1 className="main-heading mb-3">Login Form</h1>
                <br/>
                <form onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="email">email</label>
                        <input 
                           type="text"
                           name="email"
                           placeholder="email"
                           id="email"
                           required
                           autoComplete="off"
                           value={user.email}
                           onChange={handleInput}

                        />
                    </div>
                    
                    <div>
                        <label htmlFor="password">password</label>
                        <input 
                           type="password"
                           name="password"
                           placeholder="password"
                           id="password"
                           required
                           autoComplete="off"
                           value={user.password}
                           onChange={handleInput}

                        />
                    </div>
                    <br/>
                    <button type="submit" className="btn btn-submit">Login</button>

                </form>
              </div>
            </div>
          </div>
        </main>
      </section>
  </>
 )
};