import React, { useState } from 'react';

const ControlledField = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const [error, setError] = useState('')

    const handleEmailChange = e => {
        setEmail(e.target.value);
    }

    const handlePasswordChange = e => {
        console.log(e.target.value)
        setPassword(e.target.value)

        if(password.length < 6){
            setError('Password must be 6 character or longer')

        }
        else{
            setError('')
        }
    }

    

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(email, password)
    }

    


    return (


        <div>
            <form onSubmit={handleSubmit}>
                <input type="text" name='email' onChange={handleEmailChange} defaultValue={email} placeholder='Email' required />
                <br />
                <input type="password" name='password' placeholder='Your Password' onChange={handlePasswordChange} defaultValue={password} required />
                <br />
                <input type="submit" value="Submit" />
            </form>
            <p style={{color: 'red'}}><small>{error}</small></p>
        </div>
    );
};

export default ControlledField;