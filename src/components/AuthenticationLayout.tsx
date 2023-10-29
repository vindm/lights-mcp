'use client'
import logo from "../assets/superads.png"
import styles from "../styles/space.module.css"
/*
  This example requires some changes to your config:

  ```
  // tailwind.config.js
  module.exports = {
    // ...
    plugins: [
      // ...
      require('@tailwindcss/forms'),
    ],
  }
  ```
*/
export default function AuthenticationLayout(props) {
    return (
        <div className={`w-full min-h-full overflow-hidden absolute ${styles['space-wrap']}`}>
            <div className="z-10 relative flex min-h-full flex-1 flex-col justify-center py-12 sm:px-6 lg:px-8">
                <div className="sm:mx-auto sm:w-full sm:max-w-md">
                    <img
                        className="mx-auto h-24 w-auto"
                        src={logo.src}
                        alt="Your Company"
                    />
                    <h2 className="mt-2 text-center text-2xl font-bold leading-9 tracking-tight text-white">
                        {props.header}
                    </h2>
                    {props.description && <div className="text-center tracking-tight text-gray-900">{props.description}</div>}
                </div>

                <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-[480px]">
                    <div className="bg-white px-6 py-12 shadow sm:rounded-lg sm:px-12">
                        {props.children}
                    </div>

                    <p className="mt-10 text-center text-sm text-gray-100">
                        {props.bottomText}
                    </p>
                </div>
            </div>
            <div className={styles.space}></div>
        </div>
    )
}
