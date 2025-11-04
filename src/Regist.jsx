import './App.css'
function Regist (){
    return(
     <div className="container">
        <div className="div1">
        <p className='p1'>Welcom Back</p>
        <p className='p2'>Sign in to your account</p>
        </div>
        <div className="form">
        <label for='email'>Email</label> <br></br>
       <input type='email' id='email' name='email' placeholder='domat@example.com' className='input'></input><br></br>

         <label for='password'>Password</label> <br></br>
       <input type='password' id='password' name='password' placeholder='Enter your password' className='input'></input><br></br>
      
       <div className="form1">
        <div className="f22">
        <input type='checkbox' name='remember' id='remember' className='check'></input>
        <label for='remember'>Remember me</label>
        </div>
        <p className='p3'>Forget Password</p>
       </div>
        
        <button className='btn'>Sign in </button>
        <p className='p4'>__________________________________<span>or</span>___________________________________</p>
        <button className='btnn'>Sign in with Google </button>
        
        <div className="div5">
        <p className='pp'>Don't have an accoun?</p>
        <p className='pp1'>Sign up</p>
         </div>
        </div>
     </div>
    )
}
export default Regist       