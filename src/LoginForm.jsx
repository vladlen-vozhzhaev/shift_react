import {useState} from "react";

function LoginForm(){
    const [login, setLogin] = useState('');
    const [pass, setPass] = useState('');
    function handleChange(event){
        const {name, value} = event.target;
        if(name === 'login') setLogin(value);
        else if(name === 'pass') setPass(value);
    }
    function handlerSubmit(e){
        e.preventDefault();
        console.log(login, pass);
    }
    return (
        <form onSubmit={handlerSubmit}>
            <input type="text" onChange={handleChange} value={login} name="login" placeholder="Login"/>
            <input type="password" onChange={handleChange} value={pass} name="pass" placeholder="Password"/>
            <input type="submit"/>
        </form>
    )
}

export default LoginForm