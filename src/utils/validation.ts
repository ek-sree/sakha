interface ValidationErrors {
    name?: string;
    phoneNumber?: string;
    email?: string;
    password?: string;
}

export function validate(name?: string, phoneNumber?: string, email?: string, password?: string, setErrors?: React.Dispatch<React.SetStateAction<ValidationErrors>>): boolean {
        const next: ValidationErrors = {};
        if (!name?.trim()){
            next.name = 'Please enter your name';
        } else if (name.trim().length < 2) {
            next.name = 'Name must be at least 2 characters';
        }
        if (!phoneNumber?.trim()) {
            next.phoneNumber = 'Please enter your phone number';
        } else if (!/^[0-9+()\-\s]{6,}$/.test(phoneNumber)) {
            next.phoneNumber = 'Enter a valid phone number';
        }
        if (!email?.trim()) {
            next.email = 'Please enter your email';
        } else if (!/^\S+@\S+\.\S+$/.test(email)) {
            next.email = 'Enter a valid email';
        }
        if (!password) {
            next.password = 'Please enter your password';
        } else if (password.length < 6) {
            next.password = 'Password must be at least 6 characters';
        } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+/.test(password)) {
            next.password = 'Password must contain at least one uppercase letter, one lowercase letter, one number and one special character';
        }
        setErrors?.(next);
        return Object.keys(next).length === 0;
    }