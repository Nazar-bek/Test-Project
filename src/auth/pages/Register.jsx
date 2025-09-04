import { RegisterForm } from '@/components/register-form';
import React from 'react'


const Register = () => {
  return (
  <div className="flex h-[100vh]  w-full items-center justify-center p-6 md:p-10">
       <div className="w-full max-w-sm">
         <RegisterForm/>
       </div>
     </div>
  )
}

export default Register;
