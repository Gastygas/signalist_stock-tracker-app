'use server';

import { auth } from "@/lib/better-auth/auth";
import { inngest } from "@/lib/inngest/client";
import { headers } from "next/headers";

export const signUpWithEmail = async ({ email, password, fullName, country, investmentGoals, riskTolerance, preferredIndustry }: SignUpFormData) => {
    try {
        const response = await auth.api.signUpEmail({
            body: {
                email,
                password,
                name: fullName,
            }
        })
        if (response) {
            await inngest.send({
                name: 'app/user.created',
                data: {
                    email,
                    name: fullName,
                    country,
                    investmentGoals,
                    riskTolerance,
                    preferredIndustry
                }
            })
        }

        return { success: true, data: response };
    } catch (error) {
        console.error('Error during sign up:', error);
        return { success: false, message: 'Sign up failed.' };
    }
}
export const signInWithEmail = async ({ email, password }: SignInFormData) => {
    try {
        const response = await auth.api.signInEmail({
            body: {
                email,
                password,
            }
        })

        return { success: true, data: response };
    } catch (error) {
        console.error('Error during sign ip:', error);
        return { success: false, message: 'Sign In failed.' };
    }
}

export const signOut = async () => {
    try {
        await auth.api.signOut({headers: await headers()});
    } catch (e) {
        console.log('sign out error', e);
        return { success: false, message: 'Sign-out failed.' };
    }
}