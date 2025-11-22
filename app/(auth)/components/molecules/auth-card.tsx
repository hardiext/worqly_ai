// components/molecules/auth-card.tsx
import { images } from "@/assets/list-image";
import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";


const AuthCard = () => {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [errors, setErrors] = useState<{ email?: string }>({});
  const [isFormValid, setIsFormValid] = useState(false);
  const [touched, setTouched] = useState(false);


  useEffect(() => {
    validateForm();
  }, [email]);
  // Validate form
  const validateForm = () => {
    let errors: { email?: string } = {};

    if (!email) {
      errors.email = 'Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errors.email = 'Email is invalid.';
    }

   

    setErrors(errors);
    setIsFormValid(Object.keys(errors).length === 0);
  };

  const handleSubmit = () => {
    if (isFormValid  && email =="hardiek@gmail.com") {
      alert("login succes")
      console.log('Form submitted successfully!');
      router.push("/")

    } else if (isFormValid && email != "hardiek@gmail.com"){
      errors.email = "account not found"

    } else {
      console.log('Form has errors. Please correct them.');
    }
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="lg:max-w-md w-full"
    >
      <div className="shadow-[0_3px_15px_rgb(0,0,0,0.2)] border dark:border-neutral-800 rounded-lg dark:bg-neutral-900 bg-neutral-100 w-full">
        <div className="p-6 bg-white dark:bg-neutral-950 rounded-lg">
          <div className="flex flex-col items-center text-center space-y-2">
            <h1 className="text-lg md:text-lg font-bold dark:text-white text-neutral-800">
              Sign in to AI Worqly Smart
            </h1>
            <p className="text-xs md:text-sm text-gray-600">
              Welcome back! Please sign in to continue
            </p>
          </div>

          {/* Social login */}
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button className="flex items-center justify-center space-x-2 px-4 h-10 dark:border-neutral-800 dark:hover:text-black border border-gray-200 shadow-sm text-sm rounded-md w-full md:w-auto hover:bg-gray-100 transition">
              <Image src={images.googleIcon} alt="google" width={16} height={16} />
              <p className="text-xs dark:text-white text-neutral-700 dark:hover:text-black">Google</p>
            </button>
            <button className="flex items-center justify-center space-x-2 px-4 h-10 dark:border-neutral-800 dark:hover:text-black border border-gray-200 shadow-sm text-sm rounded-md w-full md:w-auto hover:bg-gray-100 transition">
              <Image src={images.facebookIcon} alt="facebook" width={16} height={16} />
              <p className="text-xs dark:text-white text-neutral-700 dark:hover:text-black">Facebook</p>
            </button>
          </div>

          {/* OR separator */}
          <div className="mt-6 flex items-center gap-2">
            <div className="h-px w-full dark:bg-neutral-600 bg-gray-200"></div>
            <h1 className="text-neutral-600 dark:text-neutral-600 font-semibold text-xs">OR</h1>
            <div className="h-px w-full dark:bg-neutral-600 bg-gray-200"></div>
          </div>

          {/* Form */}
          <form className="mt-6 flex flex-col space-y-4">
            <div className="flex flex-col space-y-2">
              <label className="text-sm font-semibold text-neutral-700">
                Email address
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}

                onChange={(e) => {
                  setEmail(e.target.value);
                  setTouched(true);
                }}
                className="h-10 w-full border text-black dark:text-white border-gray-300 rounded-lg dark:border-neutral-800 px-3 placeholder:text-gray-400 text-xs focus:outline-none focus:ring-2 focus:ring-neutral-800"
              />
              {touched && errors.email && <p className="text-red-500 text-xs ">{errors.email}</p>}
            </div>
            <button
              disabled={!isFormValid}
              type="button"
              onClick={() => handleSubmit()}
              className="h-10 w-full bg-neutral-700 rounded-lg dark:bg-linear-to-r/oklch from-indigo-500 to-teal-400  dark:text-white text-white font-semibold hover:bg-neutral-900 transition">
              Continue
            </button>
          </form>
        </div>
        <div>
          <div className="py-4 border-b dark:border-neutral-700 border-neutral-300 text-xs dark:text-gray-200 text-gray-600 text-center">
            Don't have an account?{" "}
            <span className="text-teal-500 font-bold cursor-pointer hover:underline">
              Sign up
            </span>
          </div>
          <div className="text-xs font-semibold text-gray-700 dark:text-gray-400 py-4 text-center">
            Secured by SupaBase
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AuthCard;
