import EmailLogo from '../assets/signup/signup-email-logo.png';
import './Signup.css';
import './InputField';
import InputField from './InputField';

export default function Signup() {

    return (
        <div classname='signup-container'> 
            <div className='credential-container'> 
                <p className='signup-header'><b>Create your account</b></p>
                <InputField text='Username' />
                <InputField text='Email'  />
                <InputField text='Password'  />
            </div>
        </div>
    )
}