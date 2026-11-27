"use client";
import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebase";

export default function AdminLogin() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState("");
	const router = useRouter();

	async function onSubmit(e: React.FormEvent) {
		e.preventDefault();
		try {
			await signInWithEmailAndPassword(auth, email, password);
			router.push("/admin/products/new");
		} catch {
			setError("Wrong email or password");
		}
	}

	return (
		<form onSubmit={onSubmit} className="mx-auto mt-20 max-w-sm space-y-3">
			<h1 className="text-xl font-bold">Admin login</h1>
			<input
				className="w-full border p-2"
				type="email"
				placeholder="Email"
				onChange={(e) => setEmail(e.target.value)}
				required
			/>
			<input
				className="w-full border p-2"
				type="password"
				placeholder="Password"
				onChange={(e) => setPassword(e.target.value)}
				required
			/>
			{error && <p className="text-sm text-red-600">{error}</p>}
			<button className="w-full bg-black px-4 py-2 text-white">Log in</button>
		</form>
	);
}
