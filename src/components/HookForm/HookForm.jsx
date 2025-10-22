import React from 'react';
import useInputField from '../../hooks/UseInputField';

const HookForm = () => {

    const [name, nameOnChange] = useInputField('')
    const [email, emailOnChange] = useInputField('')

    const handleSubmit = e => {
        e.preventDefault();
        console.log(name, email);
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text"  onChange={nameOnChange} defaultValue={name}/>
                <br />
                <input onChange={emailOnChange} defaultValue={email} type="email" name="" id="" />
                <br />
                <input type="submit" value="Submit" />
            </form>
        </div>
    );
};

export default HookForm;