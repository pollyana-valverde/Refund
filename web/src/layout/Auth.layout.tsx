import { Outlet } from "react-router";

import logoSvg from "../assets/logo.svg";

export function AuthLayout() {
    return (
        <div className="w-screen h-screen bg-gray-400 flex flex-col items-center justify-center text-gray-100 p-3">
            <main className="bg-gray-500 p-8 rounded-xl flex flex-col items-center w-full md:max-w-115.5">
                <img src={logoSvg} alt="Logo" className="my-8" />
                <Outlet />
            </main>
        </div>
    )
}