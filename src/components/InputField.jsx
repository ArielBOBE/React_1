import EmailLogo from '../assets/signup/signup-email-logo.png';
import PasswordLogo from '../assets/signup/signup-password-logo.png';
import UsernameLogo from '../assets/signup/signup-username-logo.png';
import InfoLogo from '../assets/signup/signup-info-logo.png';
import './InputField.css';

{/* <label className='signup-label'>Username</label>
                <img className='signup-input-symbol' src={EmailLogo}></img>
                <input className='signup-input-field' placeholder="Enter your email" />

                <label className='signup-label'>Email</label>
                <img className='signup-input-symbol' src={EmailLogo}></img>
                <input className='signup-input-field' placeholder="Enter your email" />

                <label className='signup-label'>Password</label>
                <img className='signup-input-symbol' src={EmailLogo}></img>
                <input className='signup-input-field' placeholder="Enter your password" type='password' /> */}

export default function InputField(props) {

    const {text} = props;
    const arr = ['Email', 'Username', 'Password'];
    const img_arr = [EmailLogo, UsernameLogo, PasswordLogo];
    const index = arr.indexOf(text)

    return (
        <>
            <div className='input-container'>
                <label className='signup-label'>{text}</label>
                <div className='input-wrapper'>
                    <img 
                        className='signup-input-symbol' 
                        src={img_arr[index]} 
                    />
                    <input 
                        className='signup-input-field' 
                        placeholder={'Enter your '+text}
                        type={index == 2 ? 'password' : 'text'} 
                    />
                </div>
                
                {index == 2 ? 
                    <div className='signup-small-wrapper'>
                        <img className='signup-info-symbol' src={InfoLogo} />
                        <small>Minimum 8 characters with one number.</small> 
                    </div> 
                    : null
                }
            </div>
        </>
    );
}