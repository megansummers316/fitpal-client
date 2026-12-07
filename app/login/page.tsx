'use client';

import { useForm } from "react-hook-form";
import { useRouter } from 'next/navigation';

interface LoginFormData {
    username: string;
    password: string;
}

export default function Login() {
    const router = useRouter();
    //set react-hook-form
    const { register, handleSubmit, setError, formState: { errors }} = useForm<LoginFormData>({
        defaultValues: {
            username: '',
            password: ''
        }
    });
    
    const onSubmit = async (data: LoginFormData) => {
        console.log(`Submitted: ${data}`) //this will say "Submitted: {object object}"

        try {
            //create json payload
            const payload = {
                username: data.username,
                password: data.password
            };

            const apiDomain: string = process.env.NEXT_PUBLIC_API_DOMAIN!;

            const res: Response = await fetch(`${apiDomain}/users/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json'},
                body: JSON.stringify(payload),
                credentials: 'include' //include cookies in req/res so we get jwt
            });
            if (!res.ok) {
                setError('username', { message: 'Invalid login' });
            } else {
                const apiResponse = await res.json();
                console.log('login ok');
                router.push('/exercises');
            }
        } catch (error: unknown) {
            setError('username', {message: 'Login failed'});
        }
    }

    return (
        <main>
            <h1>Login</h1>
            <form onSubmit={handleSubmit(onSubmit)}>
                <fieldset>
                    <label htmlFor="username">Username:</label>
                    <input {...register("username", {required: true})} type="email"></input>
                    {errors.username && <span className="error">{errors.username.message}</span>}
                </fieldset>
                <fieldset>
                    <label htmlFor="password">Password:</label>
                    <input {...register("password", {required: true})}></input>
                    {errors.password && <span className="error">{errors.password.message}</span>}
                </fieldset>
                <button type="submit">Login</button>
            </form>
        </main>
    )
}