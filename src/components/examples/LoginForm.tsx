import LoginForm from '../LoginForm';

export default function LoginFormExample() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <LoginForm 
        onLogin={(username, password) => console.log('Login:', username, password)} 
      />
    </div>
  );
}
