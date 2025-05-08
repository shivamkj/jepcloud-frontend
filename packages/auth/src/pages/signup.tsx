// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

// import { apiUrl } from 'app/utils/constants'
// import { routes } from 'auth/utils/routes'
// import { Form, InferType, registerFunc, s, SubmitButton, useForm } from 'core/form'
// import { navigate } from 'core/routing'
// import { Google } from 'icons/custom/brands/google'
// import { Microsoft } from 'icons/custom/brands/microsoft'
// import { Button } from 'ui/core/button'
// import { Input } from 'ui/inputs/input'
// import { Shell } from './components/shell'
// import { TermsAndConditions } from './components/terms-and-conditions'
// import { TextOverLine } from './components/text-over-line'
// import { startEmailSignup } from './components/utils'

// const signupDetails = s.object({
//   firstName: s.string(),
//   lastName: s.string(),
//   email: s.string(),
// })

// export type SignupDetails = InferType<typeof signupDetails>

// export default function Login() {
//   const formHooks = useForm<SignupDetails>()
//   const register = registerFunc(formHooks.register, signupDetails)

//   async function handleSubmit(data: SignupDetails) {
//     await startEmailSignup(data)
//     navigate(routes.emailSent, { state: { email: data.email, signupData: data } })
//   }

//   return (
//     <Shell>
//       <h1 className="mb-6 text-2xl font-semibold text-gray-900">Create New Account</h1>

//       <Form className="text-left" hooks={formHooks} handleSubmit={handleSubmit} schema={signupDetails}>
//         <div className="mb-2 grid grid-cols-2 gap-2">
//           <Input label="First Name" {...register('firstName')} />
//           <Input label="Middle & Last Name" {...register('lastName')} />
//         </div>
//         <Input label="Email" type="email" wrapClass="mb-4" {...register('email')} />
//         <SubmitButton className="w-full" type="submit" title="Proceed" />
//       </Form>

//       <TextOverLine text="Or Signup With" />

//       <div className="mb-6">
//         <a href={`${apiUrl}/oauth/google/signup`}>
//           <Button variant="outline" className="mr-4 px-8">
//             <Google className="mr-2 size-6" />
//             Google
//           </Button>
//         </a>

//         <a href={`${apiUrl}/oauth/microsoft/signup`}>
//           <Button variant="outline" className="px-8">
//             <Microsoft className="mr-2 size-6" />
//             Microsoft
//           </Button>
//         </a>
//       </div>

//       <TermsAndConditions className="mb-6" />
//     </Shell>
//   )
// }
