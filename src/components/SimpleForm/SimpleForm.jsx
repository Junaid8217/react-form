import React from 'react';

const SimpleForm = () => {

    const handleSubmit = (e) => {
        e.preventDefault();

        //1. e.target.[name of the input field].value
        console.log(e.target.name.value);
        console.log(e.target.email.value);
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text" name='name' placeholder='Your Name' />
                <br />
                <input type="email" placeholder='Your Email' name='email' />
                <input type="submit" value="Submit" />
            </form>
        </div>
    );
};

export default SimpleForm;